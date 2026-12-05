"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Project } from "@/lib/cms";
import { ed } from "@/lib/edit";

export default function ProjectList({ projects, projectGroups }: { projects: Project[]; projectGroups: { key: string; label: string }[] }) {
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="filters">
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
          <Link key={p.id} id={p.id} href={`/our-work/${p.id}`} {...ed("projects", p.id)} className="pt">
            <div className="pt-img">
              <Image src={p.img} alt={`${p.name} poster featuring ${p.lead}`} fill sizes="(max-width: 1000px) 50vw, 280px" />
            </div>
            <span className="label">{p.place}</span>
            <h2>{p.name}</h2>
            <p className="lead-by">{p.lead}</p>
            {p.facts[0] && <p className="pt-facts">{p.facts[0]}</p>}
          </Link>
        ))}
      </div>
    </>
  );
}
