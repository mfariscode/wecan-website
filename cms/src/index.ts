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
  if (col.key === "giftInstitutions") {
    const n = (await db.prepare("SELECT COUNT(*) n FROM sponsorships WHERE institution_id=?").bind(id).first<{ n: number }>())?.n ?? 0;
    if (n) return c.json({ error: `Cannot delete: ${n} sponsorship${n === 1 ? "" : "s"} point at this institution. Hide it instead (untick “Visible on site”).` }, 409);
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
  for (const col of itemCollections) if (!col.private) site[col.key] = col.single ? null : [];
  for (const r of items.results) {
    const col = byKey.get(r.collection as string);
    if (!col || col.private) continue;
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
  // Media & PR page ticks leaders; list them in Leaders & bodies order. Deleted or hidden leaders drop out.
  const picked = new Set((((site.mediaPage as Row | null)?.leaders ?? []) as unknown[]).map(String));
  site.mediaLeaders = [...leaders.values()].filter((l) => picked.has(String(l.id))).map((l) => ({
    id: l.id, name: l.name, role: [l.designation, l.area].filter(Boolean).join(", "), photo: l.photo,
  }));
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

// ---------- gift campaign (JOYBOX) ----------

const SPONSOR_STATUSES = ["new", "contacted", "confirmed", "received", "distributed", "cancelled"];
const PLEDGED = ["confirmed", "received", "distributed"]; // statuses that count against an institution's need
const REG_STATUSES = ["new", "verified", "rejected"];
const PLEDGED_SQL = PLEDGED.map((x) => `'${x}'`).join(",");

type JoyLine = { needId: string; giftId: string; gift: string; kind: string; qty: number };

const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

async function itemRows(db: D1Database, collection: string, publishedOnly = true): Promise<Row[]> {
  const col = byKey.get(collection)!;
  const { results } = await db
    .prepare(`SELECT * FROM items WHERE collection=? ${publishedOnly ? "AND published=1" : ""} ORDER BY sort, id`)
    .bind(collection)
    .all<Row>();
  return results.map((r) => fromRow(col, r));
}

/** needId -> quantity already confirmed by sponsors (optionally ignoring one sponsorship). */
async function pledgedByNeed(db: D1Database, exceptId?: number): Promise<Map<string, number>> {
  const { results } = await db
    .prepare(`SELECT id, lines FROM sponsorships WHERE status IN (${PLEDGED_SQL})`)
    .all<{ id: number; lines: string }>();
  const out = new Map<string, number>();
  for (const r of results) {
    if (r.id === exceptId) continue;
    for (const l of JSON.parse(r.lines) as JoyLine[]) out.set(String(l.needId), (out.get(String(l.needId)) ?? 0) + Number(l.qty));
  }
  return out;
}

async function campaignClosed(db: D1Database) {
  await ensureSingles(db);
  const row = await db.prepare("SELECT data FROM items WHERE collection='joyboxPage' LIMIT 1").first<{ data: string }>();
  return (row ? JSON.parse(row.data).campaignStatus : "Open") === "Closed";
}

// Public read model for the /joybox pages. Never includes phone numbers, emails, coordinators, venues or addresses.
app.get("/api/v1/joybox", async (c) => {
  c.header("cache-control", "public, max-age=10, stale-while-revalidate=60");
  const db = c.env.DB;
  const [cats, gifts, insts, needs, pledged, sponsors] = await Promise.all([
    itemRows(db, "giftCategories"), itemRows(db, "gifts"), itemRows(db, "giftInstitutions"), itemRows(db, "giftNeeds"),
    pledgedByNeed(db),
    db.prepare(`SELECT institution_id, name, anonymous FROM sponsorships WHERE status IN (${PLEDGED_SQL}) ORDER BY id`).all<Row>(),
  ]);
  const giftById = new Map(gifts.map((g) => [String(g.id), g]));
  const names = new Map<string, { name: string | null }[]>();
  for (const s of sponsors.results) {
    const k = String(s.institution_id);
    names.set(k, [...(names.get(k) ?? []), { name: s.anonymous ? null : String(s.name) }]);
  }
  const body = {
    open: !(await campaignClosed(db)),
    categories: cats.map((x) => ({ id: String(x.id), name: x.name, blurb: x.blurb ?? "", who: x.who ?? "" })),
    institutions: insts.map((i) => {
      const list = needs
        .filter((n) => String(n.institution) === String(i.id) && giftById.has(String(n.gift)))
        .map((n) => {
          const g = giftById.get(String(n.gift))!;
          const needed = Number(n.quantity) || 0;
          const done = pledged.get(String(n.id)) ?? 0;
          return { id: String(n.id), giftId: String(g.id), gift: g.name, kind: g.kind || "Kit", includes: g.includes ?? "", needed, pledged: Math.min(done, needed), remaining: Math.max(needed - done, 0) };
        })
        .filter((n) => n.needed > 0);
      return {
        id: String(i.id), name: i.name, categoryId: String(i.beneficiary), district: i.district, beneficiaries: i.beneficiaries ?? null,
        photo: i.photo ?? "", about: i.about ?? "", programmeDate: i.programmeDate ?? "", programmeTime: i.programmeTime ?? "",
        needs: list, fulfilled: list.length > 0 && list.every((n) => n.remaining <= 0), sponsors: (names.get(String(i.id)) ?? []).slice(-50),
      };
    }),
  };
  return c.json(absolutize(body, new URL(c.req.url).origin));
});

// Public submit endpoints: called from the browser by the website, so CORS is limited to it.
const allowedOrigin = (origin: string, env: Env["Bindings"]) => {
  let site = "";
  try { site = new URL(env.SITE_URL).origin; } catch { /* no site url */ }
  return origin === site || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin) ? origin : "";
};
app.use("/api/submit/*", (c, next) =>
  cors({ origin: (o) => allowedOrigin(o, c.env), allowMethods: ["POST", "OPTIONS"], allowHeaders: ["content-type"], maxAge: 600 })(c, next),
);

/** Cheap bot filters: the hidden "website" field must stay empty and the form must have been open for a couple of seconds. Bots get a fake success. */
const looksLikeBot = (b: Row) => !!text(b.website, 10) || (typeof b.t === "number" && Date.now() - b.t < 2000);
const fail = (c: { json: (b: unknown, s: number) => Response }, error: string, status = 400, code?: string) => c.json({ error, code }, status);

async function tooMany(c: { env: Env["Bindings"]; req: { header: (k: string) => string | undefined } }, table: "sponsorships" | "registrations") {
  const hash = await sign(c.env.ADMIN_PASSWORD || "dev", c.req.header("cf-connecting-ip") ?? "local");
  const n = (await c.env.DB.prepare(`SELECT COUNT(*) n FROM ${table} WHERE ip_hash=? AND created_at > datetime('now','-1 hour')`).bind(hash).first<{ n: number }>())?.n ?? 0;
  return { hash, limited: n >= 6 };
}

app.post("/api/submit/sponsor", async (c) => {
  const b = await c.req.json<Row>().catch(() => null);
  if (!b) return fail(c, "Bad request");
  if (looksLikeBot(b)) return c.json({ ok: true });
  const db = c.env.DB;
  if (await campaignClosed(db)) return fail(c, "This campaign is closed.", 403, "closed");
  const rate = await tooMany(c, "sponsorships");
  if (rate.limited) return fail(c, "Too many requests. Please try again later.", 429);

  const name = text(b.name, 100);
  const phone = text(b.phone, 25).replace(/[^\d+]/g, "");
  const email = text(b.email, 120);
  if (name.length < 2) return fail(c, "Please enter your name.");
  if (phone.replace(/\D/g, "").length < 8 || phone.replace(/\D/g, "").length > 15) return fail(c, "Please enter a valid contact number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(c, "Please enter a valid email or leave it empty.");
  if (b.consent !== true) return fail(c, "Please tick the consent box.");

  const inst = (await itemRows(db, "giftInstitutions")).find((i) => String(i.id) === String(b.institutionId));
  if (!inst) return fail(c, "This institution is no longer available.", 404);
  const [needs, gifts, cats, pledged] = await Promise.all([itemRows(db, "giftNeeds"), itemRows(db, "gifts"), itemRows(db, "giftCategories"), pledgedByNeed(db)]);

  const wanted = new Map<string, number>();
  for (const l of Array.isArray(b.lines) ? (b.lines as Row[]).slice(0, 30) : []) {
    const qty = Math.floor(Number(l.qty));
    if (!(qty >= 1)) continue;
    wanted.set(String(l.needId), (wanted.get(String(l.needId)) ?? 0) + qty);
  }
  if (!wanted.size) return fail(c, "Please choose at least one gift.");
  const lines: JoyLine[] = [];
  for (const [needId, qty] of wanted) {
    const need = needs.find((n) => String(n.id) === needId && String(n.institution) === String(inst.id));
    const gift = need && gifts.find((g) => String(g.id) === String(need.gift));
    if (!need || !gift) return fail(c, "One of the gifts is no longer needed. Please refresh and choose again.", 409, "remaining");
    const left = (Number(need.quantity) || 0) - (pledged.get(needId) ?? 0);
    if (qty > left) return fail(c, `Only ${Math.max(left, 0)} of “${gift.name}” still needed.`, 409, "remaining");
    lines.push({ needId, giftId: String(gift.id), gift: String(gift.name), kind: String(gift.kind || "Kit"), qty });
  }
  const category = cats.find((x) => String(x.id) === String(inst.beneficiary));
  const r = await db
    .prepare("INSERT INTO sponsorships (name, bio, phone, email, anonymous, institution_id, institution_name, category_name, district, beneficiaries, lines, ip_hash) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(name, text(b.bio, 600), phone, email, b.anonymous === true ? 1 : 0, inst.id, inst.name, category?.name ?? "", inst.district ?? "", inst.beneficiaries ?? null, JSON.stringify(lines), rate.hash)
    .run();
  return c.json({ ok: true, id: r.meta.last_row_id });
});

app.post("/api/submit/institution", async (c) => {
  const b = await c.req.json<Row>().catch(() => null);
  if (!b) return fail(c, "Bad request");
  if (looksLikeBot(b)) return c.json({ ok: true });
  const db = c.env.DB;
  if (await campaignClosed(db)) return fail(c, "This campaign is closed.", 403, "closed");
  const rate = await tooMany(c, "registrations");
  if (rate.limited) return fail(c, "Too many requests. Please try again later.", 429);

  const institution = text(b.institutionName, 150);
  const phone = text(b.phone, 25).replace(/[^\d+]/g, "");
  const email = text(b.email, 120);
  const cat = (await itemRows(db, "giftCategories")).find((x) => String(x.id) === String(b.categoryId));
  if (institution.length < 3) return fail(c, "Please enter the institution name.");
  if (!cat) return fail(c, "Please choose the type of institution.");
  if (!text(b.district, 60)) return fail(c, "Please choose the district.");
  if (phone.replace(/\D/g, "").length < 8 || phone.replace(/\D/g, "").length > 15) return fail(c, "Please enter a valid contact number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(c, "Please enter a valid email or leave it empty.");
  if (b.consent !== true) return fail(c, "Please tick the consent box.");
  const count = b.beneficiaries === "" || b.beneficiaries == null ? null : Math.floor(Number(b.beneficiaries));
  const r = await db
    .prepare("INSERT INTO registrations (institution_name, category_name, district, address, contact_person, phone, email, beneficiaries, needs, ip_hash) VALUES (?,?,?,?,?,?,?,?,?,?)")
    .bind(institution, cat.name, text(b.district, 60), text(b.address, 400), text(b.contactPerson, 100), phone, email, count != null && count >= 0 ? count : null, text(b.needs, 1500), rate.hash)
    .run();
  return c.json({ ok: true, id: r.meta.last_row_id });
});

// ----- admin inbox: sponsorships and institution sign-ups -----

const INBOX = { sponsorships: SPONSOR_STATUSES, registrations: REG_STATUSES } as const;
type Kind = keyof typeof INBOX;
const kindOf = (v: string): Kind | null => (v === "sponsorships" || v === "registrations" ? v : null);

const csvCell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

app.get("/api/admin/inbox/:kind", async (c) => {
  const kind = kindOf(c.req.param("kind"));
  if (!kind) return c.notFound();
  const { results } = await c.env.DB.prepare(`SELECT * FROM ${kind} ORDER BY id DESC`).all<Row>();
  const rows = results.map((r) => (kind === "sponsorships" ? { ...r, anonymous: !!r.anonymous, lines: JSON.parse((r.lines as string) || "[]") } : r));
  if (c.req.query("format") !== "csv") return c.json({ statuses: INBOX[kind], rows });
  const head = kind === "sponsorships"
    ? ["id", "received", "status", "sponsor", "phone", "email", "anonymous", "bio", "institution", "group", "district", "beneficiaries", "gifts", "notes"]
    : ["id", "received", "status", "institution", "type", "district", "address", "contact person", "phone", "email", "beneficiaries", "gifts wanted", "notes"];
  const lines = rows.map((r: Row) =>
    kind === "sponsorships"
      ? [r.id, r.created_at, r.status, r.name, r.phone, r.email, r.anonymous ? "yes" : "no", r.bio, r.institution_name, r.category_name, r.district, r.beneficiaries, (r.lines as JoyLine[]).map((l) => `${l.qty} x ${l.gift}`).join("; "), r.notes]
      : [r.id, r.created_at, r.status, r.institution_name, r.category_name, r.district, r.address, r.contact_person, r.phone, r.email, r.beneficiaries, r.needs, r.notes],
  );
  const csv = [head, ...lines].map((l) => l.map(csvCell).join(",")).join("\r\n");
  return new Response("﻿" + csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="joybox-${kind}.csv"` } });
});

app.put("/api/admin/inbox/:kind/:id", async (c) => {
  const kind = kindOf(c.req.param("kind"));
  if (!kind) return c.notFound();
  const id = Number(c.req.param("id"));
  const b = await c.req.json<Row>();
  const db = c.env.DB;
  const row = await db.prepare(`SELECT * FROM ${kind} WHERE id=?`).bind(id).first<Row>();
  if (!row) return c.notFound();
  const status = b.status === undefined ? String(row.status) : String(b.status);
  if (!(INBOX[kind] as readonly string[]).includes(status)) return c.json({ error: "Unknown status" }, 400);
  if (kind === "sponsorships" && PLEDGED.includes(status)) {
    // Confirming must not promise more than the institution still needs.
    const [needs, pledged] = await Promise.all([itemRows(db, "giftNeeds", false), pledgedByNeed(db, id)]);
    for (const l of JSON.parse(row.lines as string) as JoyLine[]) {
      const need = needs.find((n) => String(n.id) === String(l.needId));
      if (!need) continue;
      const left = (Number(need.quantity) || 0) - (pledged.get(String(l.needId)) ?? 0);
      if (l.qty > left) return c.json({ error: `Cannot confirm: “${l.gift}” needs ${need.quantity}, and ${(Number(need.quantity) || 0) - left} are already confirmed. Only ${Math.max(left, 0)} left.` }, 409);
    }
  }
  await db.prepare(`UPDATE ${kind} SET status=?, notes=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(status, text(b.notes ?? row.notes, 3000), id).run();
  return c.json({ ok: true });
});

app.delete("/api/admin/inbox/:kind/:id", async (c) => {
  const kind = kindOf(c.req.param("kind"));
  if (!kind) return c.notFound();
  await c.env.DB.prepare(`DELETE FROM ${kind} WHERE id=?`).bind(Number(c.req.param("id"))).run();
  return c.json({ ok: true });
});

/** Turn an institution sign-up into a hidden institution record the team can finish and publish. */
app.post("/api/admin/inbox/registrations/:id/approve", async (c) => {
  const id = Number(c.req.param("id"));
  const db = c.env.DB;
  const r = await db.prepare("SELECT * FROM registrations WHERE id=?").bind(id).first<Row>();
  if (!r) return c.notFound();
  if (r.institution_ref) return c.json({ error: "An institution was already created from this sign-up." }, 409);
  const cat = (await itemRows(db, "giftCategories", false)).find((x) => x.name === r.category_name);
  const data = {
    name: r.institution_name, beneficiary: cat ? String(cat.id) : "", district: r.district, beneficiaries: r.beneficiaries,
    about: "", coordinator: r.contact_person, coordinatorPhone: r.phone, address: r.address,
  };
  const max = (await db.prepare("SELECT COALESCE(MAX(sort),0) m FROM items WHERE collection='giftInstitutions'").first<{ m: number }>())?.m ?? 0;
  const ins = await db.prepare("INSERT INTO items (collection, data, sort, published) VALUES ('giftInstitutions', ?, ?, 0)").bind(JSON.stringify(data), max + 1).run();
  const ref = ins.meta.last_row_id;
  await db.prepare("UPDATE registrations SET status='verified', institution_ref=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(ref, id).run();
  return c.json({ ok: true, institutionId: ref });
});

/** Ready-to-send invitation text (campaign PDF section 8) for a sponsorship. */
app.get("/api/admin/inbox/sponsorships/:id/invitation", async (c) => {
  const db = c.env.DB;
  const s = await db.prepare("SELECT * FROM sponsorships WHERE id=?").bind(Number(c.req.param("id"))).first<Row>();
  if (!s) return c.notFound();
  const inst = (await itemRows(db, "giftInstitutions", false)).find((i) => String(i.id) === String(s.institution_id));
  const tbc = "[to be confirmed]";
  const textBody = [
    "JOYBOX", "Pack a Little Joy. Share a Lot of Love.", "", "OFFICIAL INVITATION", "",
    `Dear ${s.name},`, "",
    `Thank you for your generous support of JOYBOX, the Christmas and New Year giving initiative of WE CAN Social Innovators. Your gift will bring happiness and meaningful support to the ${s.category_name || "beneficiaries"} of ${s.institution_name}, ${s.district}.`, "",
    "We warmly invite you to join us for the Christmas and New Year gifting programme, and to see for yourself the joy your kindness brings.", "",
    `- Date: ${inst?.programmeDate || tbc}`, `- Time: ${inst?.programmeTime || tbc}`, `- Venue: ${inst?.venue || tbc}`, `- Address: ${inst?.address || tbc}`, "",
    "We look forward to celebrating with you.", "", "With gratitude,", "Team JOYBOX", "WE CAN Social Innovators",
  ].join("\n");
  return c.json({ text: textBody });
});

// Anything else: the admin UI (static assets).
app.all("*", (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;
