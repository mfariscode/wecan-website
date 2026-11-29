"use client";

import { FormEvent } from "react";
import { contact } from "@/lib/site";

type Field = {
  id: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  autoComplete?: string;
  required?: boolean;
  wide?: boolean;
};

type Props = {
  fields: Field[];
  subject: string;
  submitLabel: string;
  soft?: boolean;
};

/**
 * No backend yet: on submit this opens the visitor's email app with the
 * message pre-filled to the We Can inbox. Swap handleSubmit for an API
 * route or form service when one is set up.
 */
export default function ContactForm({ fields, subject, submitLabel, soft = false }: Props) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields
      .map((f) => `${f.label}: ${String(data.get(f.id) ?? "").trim()}`)
      .join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={`form${soft ? " form--soft" : ""}`} onSubmit={handleSubmit} style={{ flex: "1.2 1 440px" }}>
      {fields.map((f) => (
        <label key={f.id} htmlFor={f.id} className={`field${f.wide || f.type === "textarea" ? " field--wide" : ""}`}>
          {f.label}
          {f.type === "textarea" ? (
            <textarea id={f.id} name={f.id} rows={5} required={f.required} />
          ) : (
            <input id={f.id} name={f.id} type={f.type ?? "text"} autoComplete={f.autoComplete} required={f.required} />
          )}
        </label>
      ))}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        <span className="form-note">Opens your email app, addressed to {contact.email}</span>
      </div>
    </form>
  );
}
