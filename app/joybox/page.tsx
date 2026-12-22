import type { Metadata } from "next";
import Link from "next/link";
import GiftFlow from "@/components/joybox/GiftFlow";
import ClosedNotice from "@/components/joybox/ClosedNotice";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";
import { getJoybox, submitBase } from "@/lib/joybox";

export async function generateMetadata(): Promise<Metadata> {
  const { joyboxPage } = await getSite();
  return { title: joyboxPage.seoTitle, description: joyboxPage.seoDescription };
}

export default async function Joybox({ searchParams }: { searchParams: Promise<{ institution?: string }> }) {
  const [{ joyboxPage: page }, data, sp] = await Promise.all([getSite(), getJoybox(), searchParams]);
  const t = Object.fromEntries(Object.entries(page)) as Record<string, string>;
  if (!data.open) return <ClosedNotice t={t} id={page.id} />;
  const reach = (t.reachList ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
  return (
    <>
      <main>
        <PageHero
          copyProps={ed("joyboxPage", page.id)}
          visual={
            <div className="jb-hero-card">
              <p className="jb-tagline">{t.tagline}</p>
              <p className="label">{t.reachTitle}</p>
              <ul>{reach.map((r) => (<li key={r}>{r}</li>))}</ul>
            </div>
          }
        >
          <p className="ph-eyebrow">{t.heroEyebrow}</p>
          <h1 className="ph-title">{t.heroTitle}</h1>
          <p className="ph-lead">{t.heroLead}</p>
          <div className="ph-actions">
            <Link href="#sponsor" className="btn btn-white">{t.heroButton1}</Link>
            <Link href="/joybox/register" className="btn btn-ghost-light">{t.heroButton2}</Link>
          </div>
        </PageHero>

        <section id="sponsor" className="container section" {...ed("joyboxPage", page.id)}>
          <GiftFlow data={data} t={t} apiBase={submitBase()} initialInstitution={sp.institution} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
