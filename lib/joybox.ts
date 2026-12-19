// Data for the gift campaign (/joybox). Operational data (needs, sponsored counts) comes from its own CMS endpoint.
const API = process.env.CMS_API_URL ?? "http://localhost:8787";

export type JoyNeed = {
  id: string; giftId: string; gift: string; kind: string; includes: string;
  needed: number; pledged: number; remaining: number;
};
export type JoyInstitution = {
  id: string; name: string; categoryId: string; district: string; beneficiaries: number | null;
  photo: string; about: string; programmeDate: string; programmeTime: string;
  needs: JoyNeed[]; fulfilled: boolean; sponsors: { name: string | null }[];
};
export type JoyCategory = { id: string; name: string; blurb: string; who: string };
export type Joybox = { open: boolean; categories: JoyCategory[]; institutions: JoyInstitution[] };

export async function getJoybox(): Promise<Joybox> {
  const res = await fetch(`${API}/api/v1/joybox`, { cache: "no-store" });
  if (!res.ok) throw new Error(`CMS API ${res.status}`);
  return res.json();
}

/** Where the browser posts forms. Public: the CMS only accepts these requests from the website's origin. */
export const submitBase = () => API;

/** Replace {name} placeholders in CMS text (client-safe copy of fill in lib/cms). */
export const fillText = (text: string, vars: Record<string, string | number>) =>
  (text ?? "").replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
