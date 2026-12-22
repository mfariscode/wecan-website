import { cache } from "react";

// Content comes from the shared CMS API (Cloudflare Worker + D1). See /cms.
const API = process.env.CMS_API_URL ?? "http://localhost:8787";

type Raw = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export type Project = {
  id: string;
  place: string;
  kind: string; // category id
  body: string; // category name
  lead: string;
  name: string;
  text: string;
  facts: string[];
  img: string;
  programs: Program[];
  lives: number; // total lives touched across this project's programs
};

export type Program = {
  id: number;
  name: string;
  text: string;
  img: string;
  lives: number | null;
  projectId: string;
  projectName: string;
  focusAreaIds: string[];
};

/** A page-text record: every field is a string (empty if the CMS has not sent it yet). `id` feeds the visual editor. */
export type PageText = Record<string, string> & { id?: number };
const pageText = (v: unknown): PageText =>
  new Proxy((v ?? {}) as PageText, { get: (t, k) => (k in t ? t[k as string] : typeof k === "string" && k !== "then" ? "" : undefined) });

/** Replace {name} placeholders in CMS text. */
export const fill = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

export const formatLives = (n: number) => n.toLocaleString("en-IN");

/** Site-relative paths stay local; anything else (uploads) is already absolute. */
async function fetchSite(): Promise<Raw> {
  const res = await fetch(`${API}/api/v1/site`, { cache: "no-store" });
  if (!res.ok) throw new Error(`CMS API ${res.status}`);
  return res.json();
}

export const getSite = cache(async () => {
  const s = await fetchSite();

  const cats: Raw[] = s.categories;
  const root = cats.find((c) => c.id === "projects");
  const groups = cats.filter((c) => c.parent_id === root?.id);
  const catName = (id: string) => cats.find((c) => c.id === id)?.name ?? "";

  const projectName = new Map<string, string>((s.projects as Raw[]).map((p) => [p.id, p.name]));
  const programs: Program[] = ((s.programs ?? []) as Raw[])
    .filter((x) => projectName.has(String(x.project)))
    .map((x) => ({
      id: x.id, name: x.name, text: x.text ?? "", img: x.img ?? "",
      lives: typeof x.lives === "number" ? x.lives : null,
      projectId: String(x.project), projectName: projectName.get(String(x.project))!, focusAreaIds: (Array.isArray(x.focusArea) ? x.focusArea : x.focusArea == null ? [] : [x.focusArea]).map(String),
    }));

  const projects: Project[] = s.projects.map((p: Raw) => {
    const mine = programs.filter((x) => x.projectId === p.id);
    return {
      id: p.id, place: p.place, kind: p.category_id, body: catName(p.category_id), lead: p.lead,
      name: p.name, text: p.text, facts: p.facts, img: p.image,
      programs: mine, lives: mine.reduce((sum, x) => sum + (x.lives ?? 0), 0),
    };
  });
  const byId = new Map(projects.map((p) => [p.id, p]));

  const posters = (s.projects as Raw[])
    .filter((p) => p.featured_order != null)
    .sort((a, b) => a.featured_order - b.featured_order)
    .map((p) => byId.get(p.id)!);

  return {
    homePage: pageText(s.homePage),
    aboutPage: pageText(s.aboutPage),
    internshipPage: pageText(s.internshipPage),
    ourWorkPage: pageText(s.ourWorkPage),
    projectPage: pageText(s.projectPage),
    siteText: pageText(s.siteText),
    joyboxPage: pageText(s.joyboxPage),
    founders: (s.founders ?? []) as { id: number; name: string; role: string; title: string; photo: string }[],
    chapters: (s.chapters ?? []) as { id: number; label: string; title: string; body: string; icon: string }[],
    expertise: (s.expertise ?? []) as { id: number; title: string; body: string }[],
    internshipHighlights: (s.internshipHighlights ?? []) as { id: number; value: string; title: string; body: string }[],
    internshipPerks: (s.internshipPerks ?? []) as { id: number; text: string }[],
    contact: s.contact as { id: number; phone: string; phoneHref: string; email: string },
    // The campaign link disappears from the menu and footer while the campaign is closed.
    navItems: (s.nav as { href: string; label: string }[]).filter((n) => !(s.joyboxPage?.campaignStatus === "Closed" && n.href.startsWith("/joybox"))),
    socials: s.socials as { href: string; label: string }[],
    stats: s.stats as { id: number; value: string; label: string }[],
    stages: s.stages as { id: number; n: string; title: string; body: string }[],
    regions: s.regions as { id: number; type: string; places: string[] }[],
    quotes: s.quotes as { id: number; text: string; name: string; role: string; img: string }[],
    team: s.team as { id: number; name: string; role: string; photo: string }[],
    logos: s.logos as { id: number; src: string; alt: string }[],
    gallery: s.gallery as { id: number; src: string; alt: string }[],
    headlines: s.headlines as { id: number; src: string; alt: string }[],
    videos: s.videos as { id: number; src: string; url: string; label: string }[],
    programmes: s.programmes as { id: number; place: string; when: string; name: string; fact: string; text: string; img: string }[],
    mediaServices: s.mediaServices as { id: number; title: string; body: string }[],
    mediaLeaders: s.mediaLeaders as { id: number; name: string; role: string; photo?: string }[],
    mediaPage: pageText(s.mediaPage),
    mediaBodies: s.mediaBodies as { id: number; name: string; work: string }[],
    campaignBodies: s.campaignBodies as { id: number; name: string }[],
    focusAreas: (s.focusAreas as Raw[]).map((f) => ({
      id: f.id as number, name: f.name as string, short: f.short as string, tint: f.tint as string, icon: f.icon as string, fact: f.fact as string,
      programs: programs.filter((x) => x.focusAreaIds.includes(String(f.id))),
    })),
    projects,
    projectGroups: [{ key: "all", label: (s.ourWorkPage?.filterAll as string) || "All projects" }, ...groups.map((g) => ({ key: g.id as string, label: g.name as string }))],
    posters,
  };
});

export type Site = Awaited<ReturnType<typeof getSite>>;
