import Link from "next/link";
import { formatLives, getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

/**
 * Accordion of seven panels. Hover or keyboard focus widens one and reveals its programs;
 * the first panel is open until another is chosen. All state is CSS (see .focus-panel in globals.css),
 * so it needs no client JavaScript. On phones the panels stack, fully open.
 */
export default async function FocusAreas() {
  const { focusAreas, homePage, siteText } = await getSite();
  return (
    <section className="container section">
      <div {...ed("homePage", homePage.id)} className="section-head">
        <div className="stack" style={{ gap: 14 }}>
          <p className="eyebrow">{homePage.focusEyebrow}</p>
          <h2 className="h2">{homePage.focusTitle}</h2>
        </div>
        <p className="muted" style={{ maxWidth: "44ch" }}>{homePage.focusText}</p>
      </div>

      <ul className="focus-panels">
        {focusAreas.map((f) => (
          <li key={f.name} {...ed("focusAreas", f.id)} className="focus-panel" tabIndex={0} style={{ ["--tint" as string]: f.tint }}>
            <span className="fp-label" aria-hidden="true">{f.short}</span>

            <div className="fp-open">
              <span className="fp-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} pathLength={1} />
                </svg>
              </span>
              <h3 className="fp-name">{f.name}</h3>
              <p className="fp-fact">{f.fact}</p>
              {f.programs.length ? (
                <ul className="fp-programs">
                  {f.programs.map((x) => (
                    <li key={x.id}>
                      <Link href={`/our-work/${x.projectId}#program-${x.id}`} className="fp-program">
                        <span className="fp-program-name">{x.name}</span>
                        <span className="fp-program-meta">
                          {x.projectName}
                          {x.lives != null && <> · <strong>{formatLives(x.lives)}</strong> {siteText.livesLabel}</>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="fp-empty">{homePage.focusEmpty}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
