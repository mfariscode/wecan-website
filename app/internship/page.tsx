import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { fill, getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export async function generateMetadata(): Promise<Metadata> {
  const { internshipPage } = await getSite();
  return { title: internshipPage.seoTitle, description: internshipPage.seoDescription };
}

export default async function Internship() {
  const { programmes, contact, internshipPage, internshipHighlights, internshipPerks, siteText } = await getSite();
  return (
    <>
      <main>
        <PageHero
          copyProps={ed("internshipPage", internshipPage.id)}
          ctaLabel={internshipPage.headerButton}
          ctaHref={internshipPage.headerButtonLink}
          visual={<Image src={internshipPage.heroImage} alt="" width={1400} height={788} priority className="ph-card" sizes="(max-width: 900px) 100vw, 480px" />}
        >
          <p className="ph-eyebrow">{internshipPage.heroEyebrow}</p>
          <h1 className="ph-title">{internshipPage.heroTitle}</h1>
          <p className="ph-lead">{internshipPage.heroLead}</p>
          <div className="ph-actions">
            <Link href="#apply" className="btn btn-white">{internshipPage.heroButton1}</Link>
            <Link href="#programmes" className="btn btn-ghost-light">{internshipPage.heroButton2}</Link>
          </div>
        </PageHero>

        <section className="container" style={{ paddingTop: 72 }}>
          <ul className="perks">
            {internshipPerks.map((p) => (
              <li key={p.id} {...ed("internshipPerks", p.id)}>{p.text}</li>
            ))}
          </ul>
        </section>

        <section className="container section">
          <div className="hl-grid">
            {internshipHighlights.map((h) => (
              <div key={h.id} {...ed("internshipHighlights", h.id)}>
                <strong>{h.value}</strong>
                <b>{h.title}</b>
                <span>{h.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="programmes" className="band-white">
          <div className="container section">
            <div {...ed("internshipPage", internshipPage.id)} className="stack" style={{ gap: 16, marginBottom: 48 }}>
              <p className="eyebrow">{internshipPage.programmesEyebrow}</p>
              <h2 className="h2">{internshipPage.programmesTitle}</h2>
              <p className="lead muted" style={{ maxWidth: "52ch" }}>{internshipPage.programmesText}</p>
            </div>
            <div className="prog-grid">
              {programmes.map((p) => (
                <article key={p.id} {...ed("programmes", p.id)} className="prog-row">
                  <Image src={p.img} alt={`${p.name} internship`} width={336} height={336} sizes="168px" />
                  <div>
                    <p className="label">{p.place} · {p.when}</p>
                    <h3>{p.name}</h3>
                    <p className="f">{p.fact}</p>
                    <p className="t">{p.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="apply" className="container section split" style={{ gap: 120 }}>
          <div className="stack" {...ed("internshipPage", internshipPage.id)} style={{ flex: "5 1 360px", gap: 16 }}>
            <p className="eyebrow">{internshipPage.applyEyebrow}</p>
            <h2 className="h2">{internshipPage.applyTitle}</h2>
            <p className="lead muted" style={{ maxWidth: "46ch" }}>{internshipPage.applyText}</p>
          </div>
          <div style={{ flex: "6 1 440px", display: "flex" }}>
            <ContactForm
              email={contact.email}
              soft
              note={fill(siteText.formNote, { email: contact.email })}
              subject={internshipPage.formSubject}
              submitLabel={internshipPage.formButton}
              fields={[
                { id: "a-name", label: siteText.formName, autoComplete: "name", required: true },
                { id: "a-phone", label: siteText.phoneLabel, type: "tel", autoComplete: "tel" },
                { id: "a-email", label: siteText.emailLabel, type: "email", autoComplete: "email", required: true, wide: true },
                { id: "a-college", label: internshipPage.formCollege, wide: true },
                { id: "a-msg", label: internshipPage.formWhy, type: "textarea" },
              ]}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
