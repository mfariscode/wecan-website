// Schema-driven admin. Every form and list is generated from /api/admin/schema.
const $app = document.getElementById("app");
let schema = [];
let cache = {}; // key -> rows (categories/projects are needed for selects)

// ---- tiny DOM helper (no innerHTML: content is always text) ----
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, "");
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
  return el;
}

function toast(msg, bad = false) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "show" + (bad ? " bad" : "");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (t.className = ""), 2600);
}

async function api(path, opts = {}) {
  const res = await fetch(path, {
    credentials: "same-origin",
    ...opts,
    headers: opts.body && !(opts.body instanceof FormData) ? { "content-type": "application/json", ...opts.headers } : opts.headers,
    body: opts.body && !(opts.body instanceof FormData) ? JSON.stringify(opts.body) : opts.body,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !path.endsWith("/login")) { renderLogin(); throw new Error("Signed out"); }
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}

const col = (key) => schema.find((c) => c.key === key);
const load = async (key) => (cache[key] = await api(`/api/admin/c/${key}`));

// ---- login ----
function renderLogin(msg = "") {
  const pw = h("input", { id: "pw", type: "password", placeholder: "Enter password", autofocus: true, autocomplete: "current-password" });
  const err = h("div", { class: "err", role: "alert" }, msg);
  const btn = h("button", { class: "btn", type: "submit" }, "Sign in");
  const form = h("form", {},
    h("img", { class: "mark", src: "/img/logo-wordmark.png", alt: "We Can" }),
    h("h1", {}, "Welcome back"),
    h("p", { class: "sub" }, "Sign in to edit the We Can website."),
    h("div", { class: "field" }, h("label", { for: "pw" }, "Password"), pw),
    err, btn);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    try { await api("/api/admin/login", { method: "POST", body: { password: pw.value } }); start(); }
    catch (x) { err.textContent = x.message; btn.disabled = false; pw.select(); }
  });
  $app.replaceChildren(h("div", { class: "login" }, h("main", {}, form), h("p", { class: "foot" }, "We Can · Content studio")));
}

// ---- shell ----
const INBOX = [{ key: "sponsorships", label: "Sponsorships" }, { key: "registrations", label: "Institution sign-ups" }];
function shell(activeKey, content) {
  const groups = [...new Set(schema.map((c) => c.group))];
  const nav = h("aside", {}, h("h1", {}, "We Can CMS"));
  nav.append(h("a", { class: activeKey === "visual" ? "on" : "", onclick: () => (location.hash = "#/visual") }, "Visual editor"));
  nav.append(h("h2", {}, "Content"));
  for (const g of groups) {
    nav.append(h("h2", {}, g));
    if (g === "Gift campaign") for (const i of INBOX) nav.append(h("a", { class: i.key === activeKey ? "on" : "", onclick: () => (location.hash = `#/${i.key}`) }, i.label));
    for (const c of schema.filter((x) => x.group === g)) {
      nav.append(h("a", { class: c.key === activeKey ? "on" : "", onclick: () => (location.hash = `#/${c.key}`) }, c.label));
    }
  }
  nav.append(h("button", { class: "out", onclick: async () => { await api("/api/admin/logout", { method: "POST" }); renderLogin(); } }, "Sign out"));
  $app.replaceChildren(h("div", { class: "layout" }, nav, h("main", {}, content)));
}

// ---- list (reused: full page and visual-editor side panel) ----
// opts: { onOpen(key,id), onAdd(key) }
async function listView(key, opts) {
  const c = col(key);
  const rows = await load(key);
  if (key === "projects" || key === "focusAreas") await load("categories").catch(() => {});
  const subField = c.fields.find((f) => f.key === c.subtitle);
  if (subField?.type === "ref") await load(subField.ref).catch(() => {});
  const titleField = c.fields.find((f) => f.key === c.title);
  if (titleField?.type === "ref") await load(titleField.ref).catch(() => {});
  const refLabel = (f, v) => { const row = cache[f.ref]?.find((x) => String(x.id) === String(v)); return row ? row[col(f.ref).title] : ""; };
  const imgField = c.fields.find((f) => f.type === "image");
  const catName = (id) => cache.categories?.find((x) => x.id === id)?.name;
  const subLabel = c.subtitle ? col(key).fields.find((f) => f.key === c.subtitle)?.label : key === "projects" ? "Place" : key === "categories" ? "Parent" : "";
  const showCat = key === "projects";
  const body = h("tbody");
  const table = h("table", { class: "tbl" },
    h("thead", {}, h("tr", {},
      c.ordered ? h("th", { class: "w-grip" }) : null,
      imgField ? h("th", { class: "w-img" }) : null,
      h("th", {}, "Name"),
      subLabel ? h("th", { class: "hide-s" }, subLabel) : null,
      showCat ? h("th", { class: "hide-s" }, "Category") : null,
      h("th", { class: "w-status" }, "Status"),
      h("th", { class: "w-act" }))),
    body);
  let q = "", catF = "";
  const searchable = (r) => Object.values(r).flat().map(String).join(" ").toLowerCase() + " " + (catName(r.category_id) ?? "").toLowerCase();
  const count = h("span", { class: "count" });
  const search = h("input", { class: "search", type: "search", placeholder: `Search ${c.label.toLowerCase()}…`, "aria-label": "Search" });
  search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); paint(); });
  const catSel = showCat ? h("select", { class: "filter-sel", onchange: (e) => { catF = e.target.value; paint(); } },
    h("option", { value: "" }, "All categories"),
    (cache.categories ?? []).filter((x) => x.parent_id).map((x) => h("option", { value: x.id }, x.name))) : null;
  const toolbar = h("div", { class: "toolbar" }, h("div", { class: "search-wrap" }, search), catSel, h("span", { class: "sp" }), count);
  const list = h("div", { class: "tbl-wrap" }, table);
  const paint = () => {
    body.replaceChildren();
    const filtering = !!(q || catF);
    const shown = rows.filter((r) => (!q || searchable(r).includes(q)) && (!catF || r.category_id === catF));
    count.textContent = filtering ? `${shown.length} of ${rows.length}` : `${rows.length} ${rows.length === 1 ? c.singular : c.label.toLowerCase()}`;
    if (!shown.length) body.append(h("tr", {}, h("td", { class: "empty", colspan: 8 }, rows.length ? "No matches." : `No ${c.label.toLowerCase()} yet.`)));
    for (const r of shown) {
      const refRow = subField?.type === "ref" ? cache[subField.ref]?.find((x) => String(x.id) === String(r[c.subtitle])) : null;
      const sub = c.subtitle ? (refRow ? refRow[col(subField.ref).title] : r[c.subtitle]) : key === "categories" ? (r.parent_id ? catName(r.parent_id) ?? r.parent_id : "—") : "";
      const tr = h(
        "tr",
        { draggable: c.ordered && !filtering ? "true" : false, onclick: (e) => { if (!e.target.closest(".grip")) opts.onOpen(key, r.id); } },
        c.ordered ? h("td", { class: "w-grip" }, h("span", { class: "grip", title: "Drag to reorder" }, "⠿")) : null,
        imgField ? h("td", { class: "w-img" }, r[imgField.key] ? h("img", { src: r[imgField.key], alt: "", loading: "lazy" }) : h("span", { class: "noimg" })) : null,
        h("td", { class: "name" }, (titleField?.type === "ref" ? refLabel(titleField, r[c.title]) : r[c.title]) || "(untitled)"),
        subLabel ? h("td", { class: "muted hide-s" }, sub) : null,
        showCat ? h("td", { class: "hide-s" }, h("span", { class: "tag" }, catName(r.category_id) ?? "—")) : null,
        h("td", { class: "w-status" }, h("span", { class: "pill" + (r.published ? " on" : "") }, r.published ? "Live" : "Hidden")),
        h("td", { class: "w-act" }, h("span", { class: "chev" }, "›")),
      );
      if (c.ordered && !filtering) {
        tr.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", String(r.id)); tr.classList.add("drag"); });
        tr.addEventListener("dragend", () => tr.classList.remove("drag"));
        tr.addEventListener("dragover", (e) => e.preventDefault());
        tr.addEventListener("drop", async (e) => {
          e.preventDefault();
          const from = e.dataTransfer.getData("text/plain");
          const a = rows.findIndex((x) => String(x.id) === from);
          const b = rows.findIndex((x) => x.id === r.id);
          if (a < 0 || a === b) return;
          rows.splice(b, 0, rows.splice(a, 1)[0]);
          paint();
          try { await api(`/api/admin/c/${key}/reorder`, { method: "POST", body: { ids: rows.map((x) => x.id) } }); toast("Order saved"); opts.onChange?.(); }
          catch (x) { toast(x.message, true); }
        });
      }
      body.append(tr);
    }
  };
  paint();
  return h("div", {}, toolbar, list);
}

async function renderList(key) {
  const c = col(key);
  if (!c) return (location.hash = `#/${schema[0].key}`);
  if (c.single) {
    const rows = await load(key);
    return renderForm(key, rows[0]?.id ?? "new");
  }
  const body = await listView(key, { onOpen: (k, id) => (location.hash = `#/${k}/${id}`) });
  const note = key === "projects"
    ? h("div", { class: "tree-note" }, "Every project sits in a category under the ", h("b", {}, "Projects"), " parent. Both websites read the same list.")
    : null;
  shell(key, [
    h("div", { class: "head" }, h("h2", {}, c.label), h("button", { class: "btn", onclick: () => (location.hash = `#/${key}/new`) }, `+ Add ${c.singular}`)),
    note,
    body,
  ]);
}

// ---- field widgets ----
function imageField(f, value, set) {
  const url = h("input", { type: "text", value: value || "", placeholder: "Image URL or upload" });
  const pv = h("div", { class: "pv" });
  const paint = () => pv.replaceChildren(url.value ? h("img", { src: url.value, alt: "" }) : "No image");
  const update = () => { set(url.value); paint(); };
  url.addEventListener("input", update);
  const file = h("input", { type: "file", accept: "image/*", style: "display:none" });
  file.addEventListener("change", async () => {
    if (!file.files[0]) return;
    const fd = new FormData();
    fd.append("file", file.files[0]);
    try { url.value = (await api("/api/admin/upload", { method: "POST", body: fd })).url; update(); toast("Uploaded"); }
    catch (x) { toast(x.message, true); }
  });
  paint();
  return h("div", { class: "img" }, pv, h("div", { class: "ctl" }, url, h("div", { class: "acts" },
    h("button", { type: "button", class: "btn ghost", onclick: () => file.click() }, "Upload"),
    h("button", { type: "button", class: "btn ghost", onclick: () => pickMedia((u) => { url.value = u; update(); }) }, "Media library"),
    h("button", { type: "button", class: "btn ghost", onclick: () => { url.value = ""; update(); } }, "Clear"),
    file)));
}

async function pickMedia(onPick) {
  const body = h("div", { class: "mb" }, "Loading…");
  const close = () => modal.remove();
  const modal = h("div", { class: "modal", onclick: (e) => e.target === modal && close() },
    h("div", { class: "box" }, h("div", { class: "mh" }, h("b", {}, "Media library"), h("button", { class: "btn ghost", onclick: close }, "Close")), body));
  document.body.append(modal);
  try {
    const items = await api("/api/admin/media");
    body.replaceChildren(...(items.length ? items.map((m) => h("div", { class: "tile", onclick: () => { onPick(m.url); close(); } }, h("img", { src: m.url, alt: "", loading: "lazy" }), h("span", {}, m.name))) : ["No uploads yet."]));
  } catch (x) { body.textContent = x.message; }
}

function widget(f, value, set, ctx) {
  switch (f.type) {
    case "textarea": { const t = h("textarea", {}, ); t.value = value ?? ""; t.addEventListener("input", () => set(t.value)); return t; }
    case "image": return imageField(f, value, set);
    case "list": { const t = h("textarea", {}); t.value = (value ?? []).join("\n"); t.addEventListener("input", () => set(t.value.split("\n").map((s) => s.trim()).filter(Boolean))); return t; }
    case "number": { const i = h("input", { type: "number", value: value ?? "" }); i.addEventListener("input", () => set(i.value === "" ? null : Number(i.value))); return i; }
    case "select": {
      const sel = h("select", {}, f.required ? h("option", { value: "" }, "Choose…") : null, (f.options ?? []).map((o) => h("option", { value: o }, o)));
      sel.value = value ?? f.default ?? "";
      set(sel.value);
      sel.addEventListener("change", () => set(sel.value));
      return sel;
    }
    case "boolean": { const cb = h("input", { type: "checkbox" }); cb.checked = !!value; cb.addEventListener("change", () => set(cb.checked)); return cb; }
    case "color": { const i = h("input", { type: "text", value: value ?? "", placeholder: "#102CD9" }); i.addEventListener("input", () => set(i.value)); return i; }
    case "category": {
      const cats = cache.categories ?? [];
      const sel = h("select", {}, h("option", { value: "" }, f.required ? "Choose…" : "— none (top level) —"));
      const kids = (pid, depth) => cats.filter((c) => (c.parent_id || null) === pid).forEach((c) => {
        if (c.id !== ctx.id) sel.append(h("option", { value: c.id }, "— ".repeat(depth) + c.name));
        kids(c.id, depth + 1);
      });
      kids(null, 0);
      sel.value = value ?? "";
      sel.addEventListener("change", () => set(sel.value));
      return sel;
    }
    case "ref": {
      const target = col(f.ref);
      const sel = h("select", {}, h("option", { value: "" }, "Choose…"),
        (cache[f.ref] ?? []).map((r) => h("option", { value: String(r.id) }, (r[target.title] || String(r.id)) + (target.subtitle && r[target.subtitle] ? ` · ${r[target.subtitle]}` : ""))));
      sel.value = value == null ? "" : String(value);
      sel.addEventListener("change", () => set(sel.value));
      return sel;
    }
    case "refs": {
      const target = col(f.ref);
      const chosen = new Set((Array.isArray(value) ? value : value == null || value === "" ? [] : [value]).map(String));
      set([...chosen]);
      return h("div", { class: "multi" }, (cache[f.ref] ?? []).map((r) => {
        const cb = h("input", { type: "checkbox" });
        cb.checked = chosen.has(String(r.id));
        cb.addEventListener("change", () => { cb.checked ? chosen.add(String(r.id)) : chosen.delete(String(r.id)); set([...chosen]); });
        return h("label", {}, cb, r[target.title] || String(r.id));
      }));
    }
    case "projects": {
      const chosen = new Set(value ?? []);
      return h("div", { class: "multi" }, (cache.projects ?? []).map((p) => {
        const cb = h("input", { type: "checkbox" });
        cb.checked = chosen.has(p.id);
        cb.addEventListener("change", () => { cb.checked ? chosen.add(p.id) : chosen.delete(p.id); set([...chosen]); });
        return h("label", {}, cb, p.name);
      }));
    }
    default: {
      const i = h("input", { type: f.type === "url" ? "url" : "text", value: value ?? "" });
      if (f.key === "id" && ctx.id !== "new") i.disabled = true;
      i.addEventListener("input", () => set(i.value));
      return i;
    }
  }
}

// ---- form (reused: full page and visual-editor side panel) ----
// opts: { onDone(saved:boolean) }
async function formView(key, id, opts) {
  const c = col(key);
  const isNew = id === "new";
  await Promise.all([
    load("categories"),
    c.fields.some((f) => f.type === "projects") ? load("projects") : null,
    ...c.fields.filter((f) => f.type === "ref" || f.type === "refs").map((f) => load(f.ref)),
  ]);
  const rec = isNew ? { published: true } : (await load(key)).find((r) => String(r.id) === String(id));
  if (!rec) throw new Error("Not found");
  const data = { ...rec };

  const form = h("div", { class: "form" });
  for (const f of c.fields) {
    form.append(h("div", { class: "field" }, h("label", {}, f.label, f.required ? " *" : ""), widget(f, data[f.key], (v) => (data[f.key] = v), { id: isNew ? "new" : id }), f.help ? h("div", { class: "help" }, f.help) : null));
  }
  const pub = h("input", { type: "checkbox" });
  pub.checked = data.published !== false;
  pub.addEventListener("change", () => (data.published = pub.checked));

  const saveBtn = h("button", { class: "btn" }, c.single ? "Save" : isNew ? `Create ${c.singular}` : "Save changes");
  saveBtn.addEventListener("click", async () => {
    saveBtn.disabled = true;
    try {
      const body = Object.fromEntries(c.fields.map((f) => [f.key, data[f.key]]));
      body.published = data.published !== false;
      if (isNew) await api(`/api/admin/c/${key}`, { method: "POST", body });
      else await api(`/api/admin/c/${key}/${id}`, { method: "PUT", body });
      toast("Saved");
      opts.onDone(true);
    } catch (x) { toast(x.message, true); saveBtn.disabled = false; }
  });

  const bar = h("div", { class: "bar" }, saveBtn,
    c.single ? null : h("button", { class: "btn ghost", onclick: () => opts.onDone(false) }, "Cancel"),
    h("span", { class: "sp" }),
    h("label", { class: "switch" }, pub, "Visible on site"),
    !isNew && !c.single ? h("button", { class: "btn danger", onclick: async () => {
      if (!confirm(`Delete this ${c.singular}? This cannot be undone.`)) return;
      try { await api(`/api/admin/c/${key}/${id}`, { method: "DELETE" }); toast("Deleted"); opts.onDone(true); }
      catch (x) { toast(x.message, true); }
    } }, "Delete") : null);

  return { title: c.single ? c.label : isNew ? `New ${c.singular}` : `Edit ${c.singular}`, el: h("div", { class: "card" }, form, bar) };
}

async function renderForm(key, id) {
  const c = col(key);
  let v;
  try { v = await formView(key, id, { onDone: (saved) => { if (c.single && saved) renderForm(key, "x"); else location.hash = `#/${key}`; } }); }
  catch (x) { toast(x.message, true); return (location.hash = `#/${key}`); }
  shell(key, [h("div", { class: "head" }, h("h2", {}, v.title)), v.el]);
}

// ---- visual editor: the real site in an iframe, click anything to edit it ----
const PAGES = [["Home", "/"], ["About", "/about"], ["Our Work", "/our-work"], ["Internship", "/internship"], ["Media & PR", "/media-pr"], ["Share a Gift", "/joybox"], ["Register", "/joybox/register"]];
let siteUrl = "";

async function renderVisual() {
  if (!siteUrl) siteUrl = (await api("/api/admin/config")).siteUrl.replace(/\/$/, "");
  const siteOrigin = new URL(siteUrl).origin;
  let path = sessionStorage.getItem("cms-path") || "/";
  const frame = h("iframe", { class: "site-frame", title: "Website preview" });
  const panel = h("div", { class: "vpanel-body" });
  const panelTitle = h("b", {}, "");
  const tabs = h("div", { class: "vtabs" });

  const go = (p) => { path = p; sessionStorage.setItem("cms-path", p); frame.src = `${siteUrl}${p}${p.includes("?") ? "&" : "?"}cms=1`; paintTabs(); };
  const reloadFrame = () => frame.contentWindow?.postMessage({ type: "cms-reload" }, siteOrigin);
  const paintTabs = () => tabs.replaceChildren(...PAGES.map(([label, p]) => h("button", { class: "vtab" + (p === path ? " on" : ""), onclick: () => go(p) }, label)));

  const hint = () => { panelTitle.textContent = "Edit"; panel.replaceChildren(h("div", { class: "empty" }, "Click any card, number, photo or text on the page to edit it. Use “Manage list” to add, hide or reorder items.")); };
  const openForm = async (key, id) => {
    try {
      const v = await formView(key, id, { onDone: (saved) => { if (saved) reloadFrame(); hint(); } });
      panelTitle.textContent = `${col(key).label} · ${v.title}`;
      panel.replaceChildren(v.el);
    } catch (x) { toast(x.message, true); }
  };
  const openList = async (key) => {
    const c = col(key);
    if (c.single) return openForm(key, (await load(key))[0]?.id ?? "new");
    panelTitle.textContent = c.label;
    const body = await listView(key, { onOpen: openForm, onChange: reloadFrame });
    panel.replaceChildren(h("div", { class: "vadd" }, h("button", { class: "btn", onclick: () => openForm(key, "new") }, `+ Add ${c.singular}`)), body);
  };

  const groups = [...new Set(schema.map((c) => c.group))];
  const manage = h("select", { class: "vmanage", onchange: (e) => { if (e.target.value) openList(e.target.value); e.target.value = ""; } },
    h("option", { value: "" }, "Manage list…"),
    groups.map((g) => h("optgroup", { label: g }, schema.filter((c) => c.group === g).map((c) => h("option", { value: c.key }, c.label)))));

  const onMsg = (e) => {
    if (e.origin !== siteOrigin || e.source !== frame.contentWindow) return;
    if (e.data?.type === "cms-edit" && col(e.data.collection)) openForm(e.data.collection, e.data.id);
    if (e.data?.type === "cms-path") { path = e.data.path; sessionStorage.setItem("cms-path", path); paintTabs(); }
  };
  window.addEventListener("message", onMsg);
  renderVisual.cleanup?.();
  renderVisual.cleanup = () => window.removeEventListener("message", onMsg);

  shell("visual", h("div", { class: "visual" },
    h("div", { class: "vbar" }, tabs, manage, h("a", { class: "btn ghost", href: siteUrl + path, target: "_blank", rel: "noopener" }, "Open site ↗")),
    h("div", { class: "vmain" }, frame, h("div", { class: "vpanel" }, h("div", { class: "vpanel-head" }, panelTitle), panel))));
  document.querySelector("main").classList.add("full");
  hint();
  go(path);
}

// ---- gift campaign inbox: sponsorships and institution sign-ups ----
const when = (iso) => { const d = new Date(String(iso).replace(" ", "T") + "Z"); return isNaN(d) ? iso : d.toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); };

async function renderInbox(kind) {
  const meta = INBOX.find((i) => i.key === kind);
  const isSp = kind === "sponsorships";
  let data = await api(`/api/admin/inbox/${kind}`);
  let q = "", st = "";
  const body = h("tbody");
  const count = h("span", { class: "count" });
  const search = h("input", { class: "search", type: "search", placeholder: "Search…", "aria-label": "Search" });
  search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); paint(); });
  const sel = h("select", { class: "filter-sel", onchange: (e) => { st = e.target.value; paint(); } }, h("option", { value: "" }, "All statuses"), data.statuses.map((x) => h("option", { value: x }, x)));
  const summary = (r) => isSp ? r.lines.map((l) => `${l.qty} × ${l.gift}`).join(", ") : [r.category_name, r.district].filter(Boolean).join(" · ");
  const paint = () => {
    body.replaceChildren();
    const shown = data.rows.filter((r) => (!st || r.status === st) && (!q || Object.values(r).flat().map((v) => (v && typeof v === "object" ? JSON.stringify(v) : String(v))).join(" ").toLowerCase().includes(q)));
    count.textContent = `${shown.length} of ${data.rows.length}`;
    if (!shown.length) body.append(h("tr", {}, h("td", { class: "empty", colspan: 6 }, data.rows.length ? "No matches." : "Nothing yet.")));
    for (const r of shown) body.append(h("tr", { onclick: () => openDetail(r) },
      h("td", { class: "muted" }, when(r.created_at)),
      h("td", { class: "name" }, isSp ? r.name : r.institution_name, isSp && r.anonymous ? h("span", { class: "tag" }, "anonymous") : null),
      h("td", { class: "muted hide-s" }, isSp ? r.institution_name : r.contact_person),
      h("td", { class: "muted hide-s" }, summary(r)),
      h("td", {}, h("span", { class: `pill st-${r.status}` }, r.status)),
      h("td", { class: "w-act" }, h("span", { class: "chev" }, "›"))));
  };
  const reload = async () => { data = await api(`/api/admin/inbox/${kind}`); paint(); };

  const openDetail = (r) => {
    const close = () => modal.remove();
    const status = h("select", {}, data.statuses.map((x) => h("option", { value: x }, x)));
    status.value = r.status;
    const notes = h("textarea", {}); notes.value = r.notes || "";
    const row = (k, v) => v === "" || v == null ? null : h("div", { class: "kv" }, h("span", {}, k), h("b", {}, String(v)));
    const info = isSp ? [
      row("Sponsor", r.name), row("Phone", r.phone), row("Email", r.email), row("Shown publicly as", r.anonymous ? "Anonymous" : r.name), row("About", r.bio),
      row("Institution", r.institution_name), row("Group / district", [r.category_name, r.district].filter(Boolean).join(" · ")), row("Beneficiaries", r.beneficiaries),
      h("div", { class: "kv" }, h("span", {}, "Gifts"), h("div", {}, r.lines.map((l) => h("div", {}, h("b", {}, `${l.qty} × `), l.gift, h("span", { class: "muted" }, ` (${l.kind})`))))),
    ] : [
      row("Institution", r.institution_name), row("Type", r.category_name), row("District", r.district), row("Address", r.address), row("Contact person", r.contact_person),
      row("Phone", r.phone), row("Email", r.email), row("Beneficiaries", r.beneficiaries), row("Gifts wanted", r.needs),
    ];
    const save = h("button", { class: "btn", onclick: async () => {
      try { await api(`/api/admin/inbox/${kind}/${r.id}`, { method: "PUT", body: { status: status.value, notes: notes.value } }); toast("Saved"); close(); reload(); }
      catch (x) { toast(x.message, true); }
    } }, "Save");
    const extra = [];
    if (isSp) extra.push(h("button", { class: "btn ghost", onclick: async () => {
      try { const { text } = await api(`/api/admin/inbox/sponsorships/${r.id}/invitation`); await navigator.clipboard.writeText(text); toast("Invitation copied"); }
      catch (x) { toast(x.message, true); }
    } }, "Copy invitation"));
    if (!isSp) extra.push(r.institution_ref
      ? h("button", { class: "btn ghost", onclick: () => { close(); location.hash = `#/giftInstitutions/${r.institution_ref}`; } }, "Open institution")
      : h("button", { class: "btn ghost", onclick: async () => {
          try { const res = await api(`/api/admin/inbox/registrations/${r.id}/approve`, { method: "POST" }); toast("Institution created (hidden). Add its needs, then make it visible."); close(); location.hash = `#/giftInstitutions/${res.institutionId}`; }
          catch (x) { toast(x.message, true); }
        } }, "Approve & create institution"));
    const del = h("button", { class: "btn danger", onclick: async () => {
      if (!confirm("Delete this entry? This cannot be undone.")) return;
      try { await api(`/api/admin/inbox/${kind}/${r.id}`, { method: "DELETE" }); toast("Deleted"); close(); reload(); } catch (x) { toast(x.message, true); }
    } }, "Delete");
    const modal = h("div", { class: "modal", onclick: (e) => e.target === modal && close() },
      h("div", { class: "box" }, h("div", { class: "mh" }, h("b", {}, isSp ? r.name : r.institution_name), h("button", { class: "btn ghost", onclick: close }, "Close")),
        h("div", { class: "mb detail" }, info, h("div", { class: "field" }, h("label", {}, "Status"), status), h("div", { class: "field" }, h("label", {}, "Internal notes"), notes),
          h("div", { class: "bar" }, save, extra, h("span", { class: "sp" }), del))));
    document.body.append(modal);
  };

  paint();
  shell(kind, [
    h("div", { class: "head" }, h("h2", {}, meta.label), h("a", { class: "btn ghost", href: `/api/admin/inbox/${kind}?format=csv` }, "Download CSV")),
    h("div", { class: "toolbar" }, h("div", { class: "search-wrap" }, search), sel, h("span", { class: "sp" }), count),
    h("div", { class: "tbl-wrap" }, h("table", { class: "tbl" },
      h("thead", {}, h("tr", {}, h("th", {}, "Received"), h("th", {}, isSp ? "Sponsor" : "Institution"), h("th", { class: "hide-s" }, isSp ? "Institution" : "Contact"), h("th", { class: "hide-s" }, isSp ? "Gifts" : "Group · district"), h("th", { class: "w-status" }, "Status"), h("th", { class: "w-act" }))),
      body)),
  ]);
}

// ---- router ----
async function route() {
  const [, key, id] = location.hash.split("/");
  renderVisual.cleanup?.();
  try {
    if (!key || key === "visual") return await renderVisual();
    if (INBOX.some((i) => i.key === key)) return await renderInbox(key);
    if (id) await renderForm(key, decodeURIComponent(id));
    else await renderList(key);
  } catch (x) { if (x.message !== "Signed out") toast(x.message, true); }
}

async function start() {
  try { await api("/api/admin/me"); } catch { return renderLogin(); }
  schema = await api("/api/admin/schema");
  cache = {};
  route();
}
window.addEventListener("hashchange", () => schema.length && route());
start();
