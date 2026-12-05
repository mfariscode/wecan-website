import type { Metadata } from "next";
import Link from "next/link";
import { Headlines } from "@/components/MediaSections";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export async function generateMetadata(): Promise<Metadata> {
  const { mediaPage } = await getSite();
  return { title: mediaPage.seoTitle, description: mediaPage.seoDescription };
}

export default async function MediaPR() {
  const { campaignBodies, mediaBodies, mediaLeaders, mediaPage, mediaServices, contact } = await getSite();
  return (
    <>
      <main>
        <PageHero
          copyProps={ed("mediaPage", mediaPage.id)}
          visual={<div className="ph-big"><strong>50+</strong><span>Organisations nationwide trust us</span></div>}
        >
          <p className="ph-eyebrow">{mediaPage.eyebrow}</p>
          <h1 className="ph-title">{mediaPage.title}</h1>
          <p className="ph-lead">{mediaPage.lead}</p>
        </PageHero>

        <section className="container section">
          <div className="stack" style={{ gap: 16, marginBottom: 56 }}>
            <p className="eyebrow">What we do</p>
            <h2 className="h2">Four ways we build public trust</h2>
          </div>
          <div className="svc">
            {mediaServices.map((s) => (
              <div key={s.id} {...ed("mediaServices", s.id)}>
                <b>{s.title}</b>
                <span>{s.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="band-white">
          <div className="container section">
            <div className="stack" style={{ gap: 16, marginBottom: 56 }}>
              <p className="eyebrow">Clients</p>
              <h2 {...ed("mediaPage", mediaPage.id)} className="h2">{mediaPage.clientsTitle}</h2>
            </div>
            <div className="client-cols">
              <div>
                <h3 {...ed("mediaPage", mediaPage.id)} className="label" style={{ marginBottom: 12 }}>{mediaPage.leadersTitle}</h3>
                {mediaLeaders.map((l) => (
                  <div key={l.id} {...ed("mediaLeaders", l.id)} className="client-row"><strong>{l.name}</strong><span>{l.role}</span></div>
                ))}
                <div className="client-end" />
              </div>
              <div>
                <h3 {...ed("mediaPage", mediaPage.id)} className="label" style={{ marginBottom: 12 }}>{mediaPage.bodiesTitle}</h3>
                {mediaBodies.map((b) => (
                  <div key={b.id} {...ed("mediaBodies", b.id)} className="client-row"><strong>{b.name}</strong><span>{b.work}</span></div>
                ))}
                <div className="client-end" />
              </div>
            </div>
          </div>
        </section>

        <Headlines seeAll={false} />

        <section className="band-dark">
          <div className="container section">
            <div {...ed("mediaPage", mediaPage.id)} className="stack" style={{ gap: 16, maxWidth: 720 }}>
              <p className="eyebrow eyebrow--light">Campaigns</p>
              <h2 className="h2" style={{ color: "#fff" }}>{mediaPage.campaignTitle}</h2>
              <p style={{ color: "var(--on-dark-muted)", fontSize: 19 }}>{mediaPage.campaignText}</p>
            </div>
            <p className="camp-names">{campaignBodies.map((c) => c.name).join(" · ")}</p>
          </div>
        </section>

        <section className="container section">
          <div className="cta">
            <div {...ed("mediaPage", mediaPage.id)}>
              <h2>{mediaPage.ctaTitle}</h2>
              <p style={{ marginTop: 16 }}>Call {contact.phone} or write to {contact.email}</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">{mediaPage.ctaButton}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
