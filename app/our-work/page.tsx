import type { Metadata } from "next";
import Link from "next/link";
import { GalleryMarquee, Headlines, VisualStories } from "@/components/MediaSections";
import ProjectList from "@/components/ProjectList";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { fill, getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export async function generateMetadata(): Promise<Metadata> {
  const { ourWorkPage } = await getSite();
  return { title: ourWorkPage.seoTitle, description: ourWorkPage.seoDescription };
}

export default async function OurWork() {
  const { contact, ourWorkPage, projects, projectGroups, siteText } = await getSite();
  return (
    <>
      <main>
        <PageHero
          copyProps={ed("ourWorkPage", ourWorkPage.id)}
          visual={<div className="ph-big"><strong>{projects.length}</strong><span>{ourWorkPage.heroStatLabel}</span></div>}
        >
          <p className="ph-eyebrow">{ourWorkPage.eyebrow}</p>
          <h1 className="ph-title">{ourWorkPage.title}</h1>
          <p className="ph-lead">{ourWorkPage.lead}</p>
        </PageHero>

        <section className="container stack" style={{ paddingBlock: "56px 112px", gap: 32 }}>
          <ProjectList projects={projects} projectGroups={projectGroups} />
        </section>

        <VisualStories title={ourWorkPage.visualTitle} />
        <GalleryMarquee />
        <Headlines />

        <section className="container section">
          <div className="cta">
            <div {...ed("ourWorkPage", ourWorkPage.id)}>
              <h2>{ourWorkPage.ctaTitle}</h2>
              <p style={{ marginTop: 16 }}>{fill(siteText.callLine, { phone: contact.phone, email: contact.email })}</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">{ourWorkPage.ctaButton}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
