import Link from "next/link";
import { focusAreas } from "@/lib/data";

/**
 * Accordion of seven panels. Hover or keyboard focus widens one and reveals its projects;
 * the first panel is open until another is chosen. All state is CSS (see .focus-panel in globals.css),
 * so it needs no client JavaScript. On phones the panels stack, fully open.
 */
export default function FocusAreas() {
  return (
    <section className="container section">
      <div className="section-head">
        <div className="stack" style={{ gap: 14 }}>
          <p className="eyebrow">What we work on</p>
          <h2 className="h2">Seven focus areas</h2>
        </div>
        <p className="muted" style={{ maxWidth: "44ch" }}>
          Where our programmes concentrate. Hover or tap an area to see the projects behind it.
        </p>
      </div>

      <ul className="focus-panels">
        {focusAreas.map((f) => (
          <li key={f.name} className="focus-panel" tabIndex={0} style={{ ["--tint" as string]: f.tint }}>
            <span className="fp-label" aria-hidden="true">{f.short}</span>

            <div className="fp-open">
              <span className="fp-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} pathLength={1} />
                </svg>
              </span>
              <h3 className="fp-name">{f.name}</h3>
              <p className="fp-fact">{f.fact}</p>
              <div className="fp-chips">
                {f.projects.map((p) => (
                  <Link key={p.id} href={`/our-work#${p.id}`} className="fp-chip">{p.name} →</Link>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
