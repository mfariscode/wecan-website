"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { fillText, type JoyInstitution, type Joybox } from "@/lib/joybox";

type T = Record<string, string>;
type Done = { name: string; category: string; district: string; institution: string; beneficiaries: number | null; gifts: string; anonymous: boolean };

export default function GiftFlow({ data, t, apiBase, initialInstitution }: { data: Joybox; t: T; apiBase: string; initialInstitution?: string }) {
  const start = data.institutions.find((i) => i.id === initialInstitution);
  const [catId, setCatId] = useState(start?.categoryId ?? "");
  const [district, setDistrict] = useState(start?.district ?? "");
  const [instId, setInstId] = useState(start?.id ?? "");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [draft, setDraft] = useState<Record<string, number>>({});
  const [form, setForm] = useState({ name: "", bio: "", phone: "", email: "", anonymous: false, consent: false, website: "" });
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");
  const [stale, setStale] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const opened = useRef(Date.now());
  const refs = { district: useRef<HTMLDivElement>(null), inst: useRef<HTMLDivElement>(null), gifts: useRef<HTMLDivElement>(null), form: useRef<HTMLFormElement>(null) };

  const cat = data.categories.find((c) => c.id === catId);
  const inCat = useMemo(() => data.institutions.filter((i) => i.categoryId === catId), [data, catId]);
  const districts = useMemo(() => [...new Set(inCat.map((i) => i.district))].sort(), [inCat]);
  const insts = inCat.filter((i) => i.district === district);
  const inst: JoyInstitution | undefined = data.institutions.find((i) => i.id === instId);
  const lines = inst ? inst.needs.filter((n) => cart[n.id] > 0) : [];

  const scrollTo = (r: { current: HTMLElement | null }) =>
    setTimeout(() => r.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }), 60);
  useEffect(() => { if (start) scrollTo(refs.gifts); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!data.open) return <p className="jb-note" role="status">{t.closedMessage}</p>;

  const pickCat = (id: string) => { setCatId(id); setDistrict(""); setInstId(""); setCart({}); scrollTo(refs.district); };
  const pickDistrict = (d: string) => { setDistrict(d); setInstId(""); setCart({}); scrollTo(refs.inst); };
  const pickInst = (id: string) => { setInstId(id); setCart({}); setDraft({}); scrollTo(refs.gifts); };
  const reset = () => { setCatId(""); setDistrict(""); setInstId(""); setCart({}); setDone(null); window.scrollTo({ top: 0 }); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!inst || state === "sending") return;
    setError(""); setStale(false); setState("sending");
    try {
      const res = await fetch(`${apiBase}/api/submit/sponsor`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, institutionId: inst.id, lines: lines.map((n) => ({ needId: n.id, qty: cart[n.id] })), t: opened.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (body.code === "remaining") setStale(true);
        setError(body.code === "remaining" ? t.errorRemaining : body.error || t.errorGeneric);
        setState("idle");
        return;
      }
      setDone({
        name: form.name, category: cat?.name ?? "", district: inst.district, institution: inst.name, beneficiaries: inst.beneficiaries,
        gifts: lines.map((n) => `${cart[n.id]} × ${n.gift}`).join(", "), anonymous: form.anonymous,
      });
      setState("idle");
      window.scrollTo({ top: document.getElementById("sponsor")?.offsetTop ?? 0 });
    } catch {
      setError(t.errorGeneric);
      setState("idle");
    }
  }

  if (done) {
    const rows: [string, string][] = [
      ["Sponsor name", done.name], ["Beneficiary group", done.category], ["District", done.district], ["Institution", done.institution],
      ["Total beneficiaries", done.beneficiaries == null ? "" : String(done.beneficiaries)], ["Gifts and quantities", done.gifts], ["Anonymous", done.anonymous ? "Yes" : "No"],
    ];
    return (
      <div className="jb-done" role="status">
        <h2 className="h2">{t.thanksTitle}</h2>
        <p className="lead muted">{t.thanksText}</p>
        <h3 className="jb-h3">{t.summaryTitle}</h3>
        <dl className="jb-summary">
          {rows.filter(([, v]) => v).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <button type="button" className="btn btn-primary" onClick={reset}>{t.exploreOther}</button>
      </div>
    );
  }

  return (
    <div className="jb-flow">
      <div>
        <p className="eyebrow">{t.categoryEyebrow}</p>
        <h2 className="h2">{t.categoryTitle}</h2>
        <p className="lead muted">{t.categoryText}</p>
        <div className="jb-cats">
          {data.categories.map((c) => (
            <button key={c.id} type="button" className="jb-cat" aria-pressed={c.id === catId} onClick={() => pickCat(c.id)}>
              <b>{c.name}</b>
              <span>{c.blurb}</span>
              <em>{t.categoryButton}</em>
            </button>
          ))}
        </div>
      </div>

      {cat && (
        <div ref={refs.district} className="jb-step">
          <p className="eyebrow">{t.districtEyebrow}</p>
          <h2 className="h2">{t.districtTitle}</h2>
          {districts.length ? (
            <>
              <p className="lead muted">{t.districtText}</p>
              <div className="filters">
                {districts.map((d) => (
                  <button key={d} type="button" className="filter" aria-pressed={d === district} onClick={() => pickDistrict(d)}>{d}</button>
                ))}
              </div>
            </>
          ) : (
            <p className="jb-note">{t.districtEmpty}</p>
          )}
        </div>
      )}

      {district && (
        <div ref={refs.inst} className="jb-step">
          <p className="eyebrow">{t.institutionEyebrow}</p>
          <h2 className="h2">{fillText(t.institutionTitle, { district })}</h2>
          <p className="lead muted">{t.institutionText}</p>
          <div className="jb-insts">
            {insts.map((i) => (
              <article key={i.id} className="jb-inst" data-active={i.id === instId}>
                {i.photo && <Image src={i.photo} alt="" width={640} height={360} sizes="(max-width: 700px) 100vw, 360px" />}
                <div>
                  <h3>{i.name}</h3>
                  <p className="label">{i.district} · {cat?.name}</p>
                  {i.beneficiaries != null && <p className="jb-meta"><b>{i.beneficiaries}</b> {t.beneficiariesLabel}</p>}
                  {(i.programmeDate || i.programmeTime) && <p className="jb-meta">{t.programmeLabel}: {[i.programmeDate, i.programmeTime].filter(Boolean).join(", ")}</p>}
                  {i.about && <p className="jb-about">{i.about}</p>}
                  <button type="button" className="btn btn-primary" onClick={() => pickInst(i.id)}>{t.institutionButton}</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {inst && (
        <div ref={refs.gifts} className="jb-step">
          <p className="eyebrow">{t.giftEyebrow}</p>
          <h2 className="h2">{fillText(t.giftTitle, { institution: inst.name })}</h2>
          <p className="lead muted">{t.giftText}</p>
          {inst.fulfilled && (
            <div className="jb-note" role="status">
              <p>{t.fulfilledMessage}</p>
              <button type="button" className="btn btn-primary" onClick={() => { setInstId(""); scrollTo(refs.inst); }}>{t.exploreOther}</button>
            </div>
          )}
          {!inst.needs.length && <p className="jb-note">{t.noNeeds}</p>}
          <div className="jb-gifts">
            {inst.needs.map((n) => {
              const left = n.remaining;
              const q = Math.min(Math.max(draft[n.id] ?? 1, 1), Math.max(left, 1));
              const inCart = cart[n.id] > 0;
              return (
                <article key={n.id} className="jb-gift" data-done={left <= 0}>
                  <div className="jb-gift-top">
                    <h3>{n.gift}</h3>
                    <span className="jb-kind">{n.kind}</span>
                  </div>
                  <p className="jb-inc">{n.includes}</p>
                  <p className="jb-count">
                    {left > 0 ? <><b>{left}</b> {t.neededLabel}</> : <b>{t.fulfilledLabel}</b>}
                    {n.pledged > 0 && <span> · {n.pledged} {t.pledgedLabel.toLowerCase()}</span>}
                  </p>
                  {left > 0 && (
                    <div className="jb-add">
                      <div className="jb-step-qty" role="group" aria-label="Quantity">
                        <button type="button" aria-label="Fewer" disabled={q <= 1} onClick={() => setDraft({ ...draft, [n.id]: q - 1 })}>−</button>
                        <output aria-live="polite">{q}</output>
                        <button type="button" aria-label="More" disabled={q >= left} onClick={() => setDraft({ ...draft, [n.id]: q + 1 })}>+</button>
                      </div>
                      <button type="button" className="btn btn-outline" onClick={() => { setCart({ ...cart, [n.id]: q }); if (!lines.length) scrollTo(refs.form); }}>
                        {inCart ? `✓ ${cart[n.id]} · ${t.addButton}` : t.addButton}
                      </button>
                      {inCart && <button type="button" className="jb-link" onClick={() => { const c = { ...cart }; delete c[n.id]; setCart(c); }}>{t.removeButton}</button>}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {lines.length > 0 && (
            <form ref={refs.form} className="jb-form" onSubmit={submit}>
              <h3 className="jb-h3">{t.cartTitle}</h3>
              <ul className="jb-cart">
                {lines.map((n) => (<li key={n.id}><b>{cart[n.id]} ×</b> {n.gift}</li>))}
              </ul>
              <h3 className="jb-h3">{t.formTitle}</h3>
              <p className="muted">{t.formText}</p>
              <label className="field">{t.formName}
                <input required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <small>{t.formNameHelp}</small>
              </label>
              <label className="field">{t.formPhone}
                <input required type="tel" inputMode="tel" maxLength={25} autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <small>{t.formPhoneHelp}</small>
              </label>
              <label className="field">{t.formEmail}
                <input type="email" maxLength={120} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="field">{t.formBio}
                <textarea rows={3} maxLength={600} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
                <small>{t.formBioHelp}</small>
              </label>
              <fieldset className="jb-anon">
                <legend>{t.anonQuestion}</legend>
                <label><input type="radio" name="anon" checked={form.anonymous} onChange={() => setForm({ ...form, anonymous: true })} /> {t.anonYes}</label>
                <label><input type="radio" name="anon" checked={!form.anonymous} onChange={() => setForm({ ...form, anonymous: false })} /> {t.anonNo}</label>
                <small>{t.anonNote}</small>
              </fieldset>
              <div className="jb-hp" aria-hidden="true">
                <label>Website <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
              </div>
              <label className="jb-consent">
                <input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} /> {t.consentLabel}
              </label>
              <p className="form-note">{t.privacyText}</p>
              {error && (
                <p className="jb-error" role="alert">
                  {error} {stale && <button type="button" className="jb-link" onClick={() => location.reload()}>Refresh</button>}
                </p>
              )}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "…" : t.submitButton}</button>
              </div>
            </form>
          )}

          {inst.sponsors.length > 0 && (
            <div className="jb-sponsors">
              <h3 className="jb-h3">{t.sponsorsTitle}</h3>
              <ul>{inst.sponsors.map((s, i) => (<li key={i}>{s.name ?? t.anonymousName}</li>))}</ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
