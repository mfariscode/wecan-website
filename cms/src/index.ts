import { Hono } from "hono";
import { cors } from "hono/cors";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { byKey, collections, itemCollections, type Collection } from "./collections";

type Env = {
  Bindings: { DB: D1Database; MEDIA: R2Bucket; ASSETS: Fetcher; ADMIN_PASSWORD: string; SITE_URL: string };
};
type Row = Record<string, unknown>;

const app = new Hono<Env>();

// ---------- helpers ----------

const jsonFields = (c: Collection) => c.fields.filter((f) => f.type === "list" || f.type === "projects").map((f) => f.key);

/** Column value for a projects/categories row: empty parent/ref selections are stored as NULL. */
const columnValue = (c: Collection, k: string, v: unknown) => {
  if (jsonFields(c).includes(k)) return JSON.stringify(v);
  const f = c.fields.find((x) => x.key === k);
  return v === "" && (k === "parent_id" || f?.type === "ref") ? null : v;
};

const defaultsOf = (c: Collection): Row =>
  Object.fromEntries(c.fields.filter((f) => f.default !== undefined).map((f) => [f.key, f.default]));

/** Create the single record of a page-text collection from its defaults, once. */
let singlesReady = false;
async function ensureSingles(db: D1Database) {
  if (singlesReady) return;
  const singles = itemCollections.filter((c) => c.single);
  await db.batch(
    singles.map((c) =>
      db
        .prepare("INSERT INTO items (collection, data, sort) SELECT ?, ?, 1 WHERE NOT EXISTS (SELECT 1 FROM items WHERE collection = ?)")
        .bind(c.key, JSON.stringify(defaultsOf(c)), c.key),
    ),
  );
  singlesReady = true;
}

/** DB row -> API object. */
function fromRow(c: Collection, row: Row): Row {
  if (c.table === "items") {
    // Single page-text records: fields never saved yet fall back to their default.
    return { id: row.id, ...defaultsOf(c), ...JSON.parse(row.data as string), sort: row.sort, published: !!row.published };
  }
  const out: Row = { ...row, published: !!row.published };
  for (const k of jsonFields(c)) out[k] = JSON.parse((row[k] as string) || "[]");
  return out;
}

/** Make /media/... paths absolute so other sites can use them directly. */
function absolutize(value: unknown, origin: string): unknown {
  if (typeof value === "string") return value.startsWith("/media/") ? origin + value : value;
  if (Array.isArray(value)) return value.map((v) => absolutize(v, origin));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, absolutize(v, origin)]));
  }
  return value;
}

function clean(c: Collection, body: Row): Row {
  const out: Row = {};
  for (const f of c.fields) {
    let v = body[f.key];
    if (v === undefined) continue;
    if (f.type === "list" || f.type === "projects") v = Array.isArray(v) ? v.map(String).filter(Boolean) : [];
    else if (f.type === "number") v = v === "" || v === null ? null : Number(v);
    else if (f.type === "boolean") v = !!v;
    else if (typeof v === "string") v = v.trim();
    out[f.key] = v;
  }
  return out;
}

function missing(c: Collection, data: Row, creating: boolean): string | null {
  for (const f of c.fields) {
    if (!f.required) continue;
    if (!creating && data[f.key] === undefined) continue;
    const v = data[f.key];
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return `${f.label} is required`;
  }
  return null;
}

/** A "ref" field must point at a record that exists. Returns an error message or null. */
async function badRef(db: D1Database, c: Collection, data: Row): Promise<string | null> {
  for (const f of c.fields) {
    const v = data[f.key];
    if ((f.type !== "ref" && f.type !== "refs") || v === undefined || v === null || v === "") continue;
    const target = byKey.get(f.ref!);
    if (!target) continue;
    for (const one of Array.isArray(v) ? v : [v]) {
      const row =
        target.table === "items"
          ? await db.prepare("SELECT 1 x FROM items WHERE collection=? AND CAST(id AS TEXT)=?").bind(target.key, String(one)).first()
          : await db.prepare(`SELECT 1 x FROM ${target.table} WHERE CAST(id AS TEXT)=?`).bind(String(one)).first();
      if (!row) return `${f.label}: a chosen ${target.singular} no longer exists`;
    }
  }
  return null;
}

// ---------- auth ----------

const enc = new TextEncoder();
async function sign(secret: string, msg: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function makeToken(secret: string) {
  const exp = Date.now() + 7 * 24 * 3600 * 1000;
  return `${exp}.${await sign(secret, String(exp))}`;
}
async function validToken(secret: string, token?: string) {
  if (!token || !secret) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await sign(secret, exp));
}

app.post("/api/admin/login", async (c) => {
  const { password } = await c.req.json<{ password?: string }>().catch(() => ({ password: "" }));
  const secret = c.env.ADMIN_PASSWORD;
  if (!secret || !password || !safeEqual(await sign(secret, password), await sign(secret, secret))) {
    return c.json({ error: "Wrong password" }, 401);
  }
  setCookie(c, "cms_session", await makeToken(secret), {
    httpOnly: true, secure: new URL(c.req.url).protocol === "https:", sameSite: "Strict", path: "/", maxAge: 7 * 24 * 3600,
  });
  return c.json({ ok: true });
});

app.post("/api/admin/logout", (c) => {
  deleteCookie(c, "cms_session", { path: "/" });
  return c.json({ ok: true });
});

app.use("/api/admin/*", async (c, next) => {
  if (c.req.path === "/api/admin/login" || c.req.path === "/api/admin/logout") return next();
  if (!(await validToken(c.env.ADMIN_PASSWORD, getCookie(c, "cms_session")))) return c.json({ error: "Unauthorized" }, 401);
  // CSRF: state-changing requests must come from this origin.
  if (c.req.method !== "GET") {
    const origin = c.req.header("origin");
    if (origin && origin !== new URL(c.req.url).origin) return c.json({ error: "Bad origin" }, 403);
  }
  return next();
});

app.get("/api/admin/me", (c) => c.json({ ok: true }));
app.get("/api/admin/config", (c) => c.json({ siteUrl: c.env.SITE_URL }));
app.get("/api/admin/schema", (c) => c.json(collections));

// ---------- admin CRUD ----------

function coll(key: string) {
  return byKey.get(key);
}

app.get("/api/admin/c/:key", async (c) => {
  const col = coll(c.req.param("key"));
  if (!col) return c.notFound();
  if (col.single) await ensureSingles(c.env.DB);
  const where = col.table === "items" ? "WHERE collection = ?" : "";
  const stmt = c.env.DB.prepare(`SELECT * FROM ${col.table} ${where} ORDER BY sort, rowid`);
  const { results } = await (col.table === "items" ? stmt.bind(col.key) : stmt).all<Row>();
  return c.json(results.map((r) => fromRow(col, r)));
});

app.post("/api/admin/c/:key", async (c) => {
  const col = coll(c.req.param("key"));
  if (!col) return c.notFound();
  const body = await c.req.json<Row>();
  const data = clean(col, body);
  const err = missing(col, data, true);
  if (err) return c.json({ error: err }, 400);
  const published = body.published === false ? 0 : 1;
  const db = c.env.DB;
  const refErr = await badRef(db, col, data);
  if (refErr) return c.json({ error: refErr }, 400);

  const maxSort = (
    await db
      .prepare(col.table === "items" ? "SELECT COALESCE(MAX(sort),0) m FROM items WHERE collection=?" : `SELECT COALESCE(MAX(sort),0) m FROM ${col.table}`)
      .bind(...(col.table === "items" ? [col.key] : []))
      .first<{ m: number }>()
  )?.m ?? 0;

  try {
    if (col.table === "items") {
      if (col.single) {
        const exists = await db.prepare("SELECT id FROM items WHERE collection=?").bind(col.key).first();
        if (exists) return c.json({ error: "Already exists; edit it instead" }, 409);
      }
      const r = await db
        .prepare("INSERT INTO items (collection, data, sort, published) VALUES (?,?,?,?)")
        .bind(col.key, JSON.stringify(data), maxSort + 1, published)
        .run();
      return c.json({ id: r.meta.last_row_id });
    }
    const id = String(data.id ?? "");
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return c.json({ error: "Slug must be lowercase letters, numbers and dashes" }, 400);
    const cols = Object.keys(data).filter((k) => col.fields.some((f) => f.key === k));
    const vals = cols.map((k) => columnValue(col, k, data[k]));
    await db
      .prepare(`INSERT INTO ${col.table} (${cols.join(",")}, sort, published) VALUES (${cols.map(() => "?").join(",")},?,?)`)
      .bind(...vals, maxSort + 1, published)
      .run();
    return c.json({ id });
  } catch (e) {
    return c.json({ error: String((e as Error).message).includes("UNIQUE") ? "That slug already exists" : "Save failed" }, 400);
  }
});

app.put("/api/admin/c/:key/:id", async (c) => {
  const col = coll(c.req.param("key"));
  if (!col) return c.notFound();
  const id = c.req.param("id");
  const raw = await c.req.json<Row>();
  const data = clean(col, raw);
  delete data.id; // slug is immutable
  const err = missing(col, data, false);
  if (err) return c.json({ error: err }, 400);
  const published = raw.published === undefined ? undefined : raw.published ? 1 : 0;
  const db = c.env.DB;
  const refErr = await badRef(db, col, data);
  if (refErr) return c.json({ error: refErr }, 400);

  if (col.table === "items") {
    const row = await db.prepare("SELECT data FROM items WHERE id=? AND collection=?").bind(id, col.key).first<{ data: string }>();
    if (!row) return c.notFound();
    const merged = { ...JSON.parse(row.data), ...data };
    await db
      .prepare("UPDATE items SET data=?, published=COALESCE(?,published), updated_at=CURRENT_TIMESTAMP WHERE id=?")
      .bind(JSON.stringify(merged), published ?? null, id)
      .run();
    return c.json({ ok: true });
  }
  const cols = Object.keys(data).filter((k) => col.fields.some((f) => f.key === k));
  const vals = cols.map((k) => columnValue(col, k, data[k]));
  if (col.key === "categories" && data.parent_id === id) return c.json({ error: "A category cannot be its own parent" }, 400);
  await db
    .prepare(`UPDATE ${col.table} SET ${[...cols.map((k) => `${k}=?`), "published=COALESCE(?,published)"].join(",")} WHERE id=?`)
    .bind(...vals, published ?? null, id)
    .run();
  return c.json({ ok: true });
});

/** Names the records (e.g. "3 programs") that point at this one through a "ref" field, or "" if none. */
async function usedBy(db: D1Database, target: Collection, id: string): Promise<string> {
  const found: string[] = [];
  for (const other of collections) {
    for (const f of other.fields) {
      if ((f.type !== "ref" && f.type !== "refs") || f.ref !== target.key) continue;
      const stmt =
        other.table === "items"
          ? db.prepare(
              "SELECT COUNT(*) n FROM items WHERE collection=? AND (CAST(json_extract(data, ?) AS TEXT)=? OR EXISTS (SELECT 1 FROM json_each(CASE WHEN json_type(data, ?)='array' THEN json_extract(data, ?) ELSE '[]' END) WHERE CAST(value AS TEXT)=?))",
            ).bind(other.key, `$.${f.key}`, id, `$.${f.key}`, `$.${f.key}`, id)
          : db.prepare(`SELECT COUNT(*) n FROM ${other.table} WHERE CAST(${f.key} AS TEXT)=?`).bind(id);
      const n = (await stmt.first<{ n: number }>())?.n ?? 0;
      if (n) found.push(`${n} ${n === 1 ? other.singular : other.label.toLowerCase()}`);
    }
  }
  return found.join(", ");
}

app.delete("/api/admin/c/:key/:id", async (c) => {
  const col = coll(c.req.param("key"));
  if (!col) return c.notFound();
  const id = c.req.param("id");
  const db = c.env.DB;
  if (col.key === "categories") {
    const kids = await db.prepare("SELECT COUNT(*) n FROM categories WHERE parent_id=?").bind(id).first<{ n: number }>();
    const projs = await db.prepare("SELECT COUNT(*) n FROM projects WHERE category_id=?").bind(id).first<{ n: number }>();
    if (kids?.n || projs?.n) return c.json({ error: "Category still has sub-categories or projects. Move or delete them first." }, 409);
  }
  const inUse = await usedBy(db, col, id);
  if (inUse) return c.json({ error: `Cannot delete: still used by ${inUse}. Reassign or delete those first.` }, 409);
  const stmt = col.table === "items" ? db.prepare("DELETE FROM items WHERE id=? AND collection=?").bind(id, col.key) : db.prepare(`DELETE FROM ${col.table} WHERE id=?`).bind(id);
  await stmt.run();
  return c.json({ ok: true });
});

app.post("/api/admin/c/:key/reorder", async (c) => {
  const col = coll(c.req.param("key"));
  if (!col) return c.notFound();
  const { ids } = await c.req.json<{ ids: (string | number)[] }>();
  const tbl = col.table;
  await c.env.DB.batch(ids.map((id, i) => c.env.DB.prepare(`UPDATE ${tbl} SET sort=? WHERE id=?`).bind(i + 1, id)));
  return c.json({ ok: true });
});

// ---------- uploads ----------

const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/avif": "avif" };

app.post("/api/admin/upload", async (c) => {
  const form = await c.req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return c.json({ error: "No file" }, 400);
  const ext = IMAGE_TYPES[file.type];
  if (!ext) return c.json({ error: "Only JPG, PNG, WebP, GIF or AVIF images" }, 400);
  if (file.size > 10 * 1024 * 1024) return c.json({ error: "Max 10 MB" }, 400);
  const key = `uploads/${crypto.randomUUID()}.${ext}`;
  await c.env.MEDIA.put(key, file.stream(), {
    httpMetadata: { contentType: file.type },
    customMetadata: { name: file.name.slice(0, 200) },
  });
  return c.json({ url: `/media/${key}`, key });
});

app.get("/api/admin/media", async (c) => {
  const list = await c.env.MEDIA.list({ prefix: "uploads/", limit: 500, include: ["customMetadata"] });
  const items = list.objects
    .sort((a, b) => +b.uploaded - +a.uploaded)
    .map((o) => ({ url: `/media/${o.key}`, key: o.key, name: o.customMetadata?.name ?? o.key, size: o.size, uploaded: o.uploaded }));
  return c.json(items);
});

app.delete("/api/admin/media", async (c) => {
  const key = c.req.query("key") ?? "";
  if (!key.startsWith("uploads/")) return c.json({ error: "Bad key" }, 400);
  await c.env.MEDIA.delete(key);
  return c.json({ ok: true });
});

app.get("/media/*", async (c) => {
  const key = decodeURIComponent(c.req.path.slice("/media/".length));
  const obj = await c.env.MEDIA.get(key);
  if (!obj) return c.notFound();
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag);
  h.set("cache-control", "public, max-age=31536000, immutable");
  h.set("access-control-allow-origin", "*");
  return new Response(obj.body, { headers: h });
});

// ---------- public read API (consumed by both websites) ----------

app.use("/api/v1/*", cors({ origin: "*", allowMethods: ["GET"], maxAge: 600 }));

async function loadSite(c: { env: Env["Bindings"] }) {
  const db = c.env.DB;
  await ensureSingles(db);
  const [cats, projs, items] = await Promise.all([
    db.prepare("SELECT * FROM categories WHERE published=1 ORDER BY sort, rowid").all<Row>(),
    db.prepare("SELECT * FROM projects WHERE published=1 ORDER BY sort, rowid").all<Row>(),
    db.prepare("SELECT * FROM items WHERE published=1 ORDER BY collection, sort, id").all<Row>(),
  ]);
  const site: Record<string, unknown> = {
    categories: cats.results.map((r) => fromRow(byKey.get("categories")!, r)),
    projects: projs.results.map((r) => fromRow(byKey.get("projects")!, r)),
  };
  for (const col of itemCollections) site[col.key] = col.single ? null : [];
  for (const r of items.results) {
    const col = byKey.get(r.collection as string);
    if (!col) continue;
    const obj = fromRow(col, r);
    if (col.single) site[col.key] = obj;
    else (site[col.key] as Row[]).push(obj);
  }
  resolveLeaders(site);
  return site;
}

/**
 * Projects and Media & PR entries point at a leader record. Fill in the display fields from it so both websites
 * and the public API always show the current name and designation. Unknown or hidden leaders fall back to the stored text.
 */
function resolveLeaders(site: Record<string, unknown>) {
  const leaders = new Map<string, Row>(((site.leaders ?? []) as Row[]).map((l) => [String(l.id), l]));
  const label = (l: Row) => [l.name, l.designation].filter(Boolean).join(" ");
  for (const p of site.projects as Row[]) {
    const l = p.leader_id == null ? undefined : leaders.get(String(p.leader_id));
    if (l) { p.lead = label(l); p.leader = { id: l.id, name: l.name, designation: l.designation, area: l.area, photo: l.photo }; }
  }
  site.mediaLeaders = ((site.mediaLeaders ?? []) as Row[]).flatMap((m) => {
    const l = leaders.get(String(m.leader));
    if (!l) return []; // leader deleted or hidden
    const role = m.role || [l.designation, l.area].filter(Boolean).join(", ");
    return [{ id: m.id, name: l.name, role, photo: l.photo }];
  });
}

function withCache(c: { header: (k: string, v: string) => void }) {
  c.header("cache-control", "public, max-age=30, stale-while-revalidate=300");
}

// Everything the We Can site needs, in one request.
app.get("/api/v1/site", async (c) => {
  withCache(c);
  return c.json(absolutize(await loadSite(c), new URL(c.req.url).origin));
});

app.get("/api/v1/categories", async (c) => {
  withCache(c);
  const site = await loadSite(c);
  return c.json(site.categories);
});

// ?category=<id> includes that category's sub-categories. Default: all projects under the 'projects' parent.
app.get("/api/v1/projects", async (c) => {
  withCache(c);
  const site = await loadSite(c);
  const cats = site.categories as { id: string; parent_id: string | null }[];
  const root = c.req.query("category") ?? "projects";
  const ids = new Set([root]);
  for (let grew = true; grew; ) {
    grew = false;
    for (const k of cats) if (k.parent_id && ids.has(k.parent_id) && !ids.has(k.id)) { ids.add(k.id); grew = true; }
  }
  const list = (site.projects as { category_id: string }[]).filter((p) => ids.has(p.category_id));
  return c.json(absolutize(list, new URL(c.req.url).origin));
});

app.get("/api/v1/projects/:id", async (c) => {
  withCache(c);
  const site = await loadSite(c);
  const p = (site.projects as { id: string }[]).find((x) => x.id === c.req.param("id"));
  return p ? c.json(absolutize(p, new URL(c.req.url).origin)) : c.json({ error: "Not found" }, 404);
});

// Anything else: the admin UI (static assets).
app.all("*", (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;
