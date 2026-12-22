import type { Metadata } from "next";
import Link from "next/link";
import InstitutionForm from "@/components/joybox/InstitutionForm";
import ClosedNotice from "@/components/joybox/ClosedNotice";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";
import { getJoybox, submitBase } from "@/lib/joybox";

export async function generateMetadata(): Promise<Metadata> {
  const { joyboxPage } = await getSite();
  return { title: joyboxPage.registerTitle, description: joyboxPage.registerLead };
}

export default async function RegisterInstitution() {
  const [{ joyboxPage: page }, data] = await Promise.all([getSite(), getJoybox()]);
  const t = Object.fromEntries(Object.entries(page)) as Record<string, string>;
  if (!data.open) return <ClosedNotice t={t} id={page.id} />;
  return (
    <>
      <main>
        <PageHero copyProps={ed("joyboxPage", page.id)}>
          <p className="ph-eyebrow">{t.registerEyebrow}</p>
          <h1 className="ph-title">{t.registerTitle}</h1>
          <p className="ph-lead">{t.registerLead}</p>
          <div className="ph-actions">
            <Link href="/joybox" className="btn btn-ghost-light">{t.backToJoybox}</Link>
          </div>
        </PageHero>
        <section className="container section" {...ed("joyboxPage", page.id)} style={{ maxWidth: 820 }}>
          <InstitutionForm t={t} apiBase={submitBase()} categories={data.categories} open={data.open} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
