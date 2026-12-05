import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GalleryMarquee, Headlines, Team, Testimonials, VisualStories } from "@/components/MediaSections";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export async function generateMetadata(): Promise<Metadata> {
  const { aboutPage } = await getSite();
  return { title: aboutPage.seoTitle, description: aboutPage.seoDescription };
}

export default async function About() {
  const { aboutPage, chapters, expertise, founders } = await getSite();
  return (
    <>
      <main>
        <PageHero
          copyProps={ed("aboutPage", aboutPage.id)}
          visual={<Image src={aboutPage.heroPhoto1} alt="" width={1400} height={933} priority className="ph-card" sizes="(max-width: 900px) 100vw, 480px" />}
        >
          <p className="ph-eyebrow">{aboutPage.heroEyebrow}</p>
          <h1 className="ph-title">{aboutPage.heroTitle}</h1>
          <p className="ph-lead">{aboutPage.heroLead}</p>
        </PageHero>

        <section className="container section">
          <div {...ed("aboutPage", aboutPage.id)} className="split" style={{ gap: 96, alignItems: "flex-end", marginBottom: 72 }}>
            <div className="stack" style={{ flex: "6 1 420px", gap: 16 }}>
              <p className="eyebrow">{aboutPage.legacyEyebrow}</p>
              <h2 className="h2" style={{ maxWidth: "20ch" }}>{aboutPage.legacyTitle}</h2>
            </div>
            <p className="lead" style={{ flex: "5 1 360px" }}>{aboutPage.legacyLead}</p>
          </div>
          <p className="label" style={{ marginBottom: 24 }}>{aboutPage.foundersLabel}</p>
          <ul className="founders">
            {founders.map((f) => (
              <li key={f.id} {...ed("founders", f.id)} className="founder-fig">
                {f.photo && <Image src={f.photo} alt={`${f.name}, ${f.role}`} width={400} height={500} sizes="(max-width: 900px) 33vw, 380px" />}
                <span className="label">{f.role}</span>
                <h3>{f.name}</h3>
                <span className="t">{f.title}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="band-white">
          <div className="container section">
            <div className="stack" {...ed("aboutPage", aboutPage.id)} style={{ gap: 16, marginBottom: 56 }}>
              <p className="eyebrow">{aboutPage.pathEyebrow}</p>
              <h2 className="h2">{aboutPage.pathTitle}</h2>
            </div>
            <div>
              {chapters.map((c) => (
                <div key={c.id} {...ed("chapters", c.id)} className="path-row">
                  <span className="label">{c.label}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </div>
              ))}
              <div className="path-end" />
            </div>
          </div>
        </section>

        <section className="container section">
          <div {...ed("aboutPage", aboutPage.id)} className="stack" style={{ gap: 16, marginBottom: 56 }}>
            <p className="eyebrow">{aboutPage.bringEyebrow}</p>
            <h2 className="h2">{aboutPage.bringTitle}</h2>
            {aboutPage.bringText && <p className="lead muted" style={{ maxWidth: "52ch" }}>{aboutPage.bringText}</p>}
          </div>
          <div className="expertise">
            {expertise.map((e) => (
              <div key={e.id} {...ed("expertise", e.id)}>
                <b>{e.title}</b>
                <span>{e.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="band-dark">
          <div className="container section" {...ed("aboutPage", aboutPage.id)}>
            <p className="eyebrow eyebrow--light">{aboutPage.visionEyebrow}</p>
            <h2 className="vision-title">{aboutPage.visionTitle}</h2>
            <p className="lead" style={{ color: "var(--on-dark-muted)", marginTop: 32, maxWidth: "56ch" }}>{aboutPage.visionText}</p>
          </div>
        </section>

        <Testimonials title={aboutPage.testimonialsTitle} alt count={3} />
        <VisualStories />
        <GalleryMarquee />
        <Headlines />
        <Team />

        <section className="container section">
          <div className="cta">
            <div {...ed("aboutPage", aboutPage.id)}>
              <h2>{aboutPage.ctaTitle}</h2>
              <p style={{ marginTop: 16 }}>{aboutPage.ctaText}</p>
            </div>
            <div className="btn-row">
              <Link href="/our-work" className="btn btn-primary">{aboutPage.ctaButton1}</Link>
              <Link href="/internship" className="btn btn-outline">{aboutPage.ctaButton2}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
