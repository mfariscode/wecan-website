"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import type { JoyCategory } from "@/lib/joybox";

type T = Record<string, string>;

export default function InstitutionForm({ t, apiBase, categories, open }: { t: T; apiBase: string; categories: JoyCategory[]; open: boolean }) {
  const districts = (t.registerDistricts ?? "").split(",").map((d) => d.trim()).filter(Boolean);
  const [f, setF] = useState({ institutionName: "", categoryId: "", district: "", address: "", contactPerson: "", phone: "", email: "", beneficiaries: "", needs: "", consent: false, website: "" });
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const opened = useRef(Date.now());
  const set = (k: keyof typeof f, v: string | boolean) => setF({ ...f, [k]: v });

  if (!open) return <p className="jb-note" role="status">{t.closedMessage}</p>;
  if (state === "done") {
    return (
      <div className="jb-done" role="status">
        <h2 className="h2">{t.regThanksTitle}</h2>
        <p className="lead muted">{t.regThanksText}</p>
        <Link href="/joybox" className="btn btn-primary">{t.backToJoybox}</Link>
      </div>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setError(""); setState("sending");
    try {
      const res = await fetch(`${apiBase}/api/submit/institution`, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, t: opened.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { setError(body.error || t.errorGeneric); setState("idle"); return; }
      setState("done");
      window.scrollTo({ top: 0 });
    } catch {
      setError(t.errorGeneric);
      setState("idle");
    }
  }

  return (
    <form className="jb-form jb-form--grid" onSubmit={submit}>
      <label className="field field--wide">{t.regName}
        <input required minLength={3} maxLength={150} value={f.institutionName} onChange={(e) => set("institutionName", e.target.value)} />
      </label>
      <label className="field">{t.regCategory}
        <select required value={f.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
          <option value="">—</option>
          {categories.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
        </select>
      </label>
      <label className="field">{t.regDistrict}
        <select required value={f.district} onChange={(e) => set("district", e.target.value)}>
          <option value="">—</option>
          {districts.map((d) => (<option key={d} value={d}>{d}</option>))}
        </select>
      </label>
      <label className="field field--wide">{t.regAddress}
        <textarea rows={2} maxLength={400} value={f.address} onChange={(e) => set("address", e.target.value)} />
      </label>
      <label className="field">{t.regContact}
        <input required maxLength={100} autoComplete="name" value={f.contactPerson} onChange={(e) => set("contactPerson", e.target.value)} />
      </label>
      <label className="field">{t.regPhone}
        <input required type="tel" inputMode="tel" maxLength={25} autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
      </label>
      <label className="field">{t.regEmail}
        <input type="email" maxLength={120} autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
      </label>
      <label className="field">{t.regCount}
        <input type="number" min={0} max={100000} inputMode="numeric" value={f.beneficiaries} onChange={(e) => set("beneficiaries", e.target.value)} />
      </label>
      <label className="field field--wide">{t.regNeeds}
        <textarea rows={4} maxLength={1500} value={f.needs} onChange={(e) => set("needs", e.target.value)} />
        <small>{t.regNeedsHelp}</small>
      </label>
      <div className="jb-hp" aria-hidden="true">
        <label>Website <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></label>
      </div>
      <label className="jb-consent field--wide">
        <input type="checkbox" required checked={f.consent} onChange={(e) => set("consent", e.target.checked)} /> {t.regConsent}
      </label>
      <p className="form-note field--wide">{t.regPrivacy}</p>
      {error && <p className="jb-error field--wide" role="alert">{error}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "…" : t.regSubmit}</button>
      </div>
    </form>
  );
}
