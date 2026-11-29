"use client";

import Image from "next/image";
import { useState } from "react";
import { projectGroups, projectImg, projects, type BodyKind } from "@/lib/data";

export default function ProjectList() {
  const [filter, setFilter] = useState<BodyKind | "all">("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="filters">
        <span className="eyebrow" style={{ color: "var(--muted)", marginRight: 6 }}>Show</span>
        {projectGroups.map((g) => (
          <button
            key={g.key}
            type="button"
            className="filter"
            aria-pressed={filter === g.key}
            onClick={() => setFilter(g.key)}
          >
            {g.label}
            <span className="count">
              {g.key === "all" ? projects.length : projects.filter((p) => p.kind === g.key).length}
            </span>
          </button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map((p) => (
          // tabIndex lets a tap focus the card on phones, which triggers the poster pan.
          <article key={p.id} id={p.id} className="project-card" tabIndex={0}>
            <div className="project-poster">
              <Image
                src={projectImg(p.id)}
                alt={`${p.name} poster featuring ${p.lead}`}
                fill
                sizes="(max-width: 600px) 100vw, 260px"
              />
              <span className="project-num">No. {String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
            </div>
            <div className="project-info">
              <span className="body-tag">{p.body}</span>
              <h2>{p.name}</h2>
              <div className="stack" style={{ gap: 0, lineHeight: 1.35 }}>
                <span style={{ fontWeight: 600, fontSize: 16 }}>{p.place}</span>
                <span className="muted" style={{ fontSize: 14 }}>{p.lead}</span>
              </div>
              <p>{p.text}</p>
              <div className="chip-row" style={{ marginTop: "auto", paddingTop: 6 }}>
                {p.facts.map((f) => <span key={f} className="fact">{f}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
