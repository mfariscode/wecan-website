import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import FocusAreas from "@/components/FocusAreas";
import { PartnerLogos, Testimonials } from "@/components/MediaSections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { fill, getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export default async function Home() {
  const { contact, homePage, posters, regions, siteText, stages, stats } = await getSite();
  return (
    <>
      {/* Nav + hero share the animated gradient */}
      <div className="hero">
        <div className="blob blob-a" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <SiteHeader dark />
        <div className="container hero-body">
          <div className="hero-copy" {...ed("homePage", homePage.id)}>
            <p className="hero-pill rise">
              <span className="pulse-dot" aria-hidden="true" />
              {homePage.heroPill}
            </p>
            <h1 className="hero-title rise d1">
              {homePage.heroTitleStart} <span className="shine">{homePage.heroTitleEm}</span> {homePage.heroTitleEnd}
            </h1>
            <p className="hero-lead rise d2">{homePage.heroLead}</p>
            <div className="btn-row rise d3" style={{ paddingTop: 8 }}>
              <Link href="/our-work" className="btn btn-white">{homePage.heroButton1}</Link>
              <Link href="/internship" className="btn btn-ghost-light">{homePage.heroButton2}</Link>
            </div>
          </div>
        </div>

        {/* Stats: share the hero backdrop */}
        <section aria-label="Impact in numbers" className="stats-band">
          <div className="container">
            <div className="stats">
              {stats.map((s) => (
                <div key={s.id} {...ed("stats", s.id)} className="stat">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <main>
        <PartnerLogos />
        <Testimonials />

        {/* Innovative advocacy: featured project posters */}
        <section className="container section">
          <div className="section-head" {...ed("homePage", homePage.id)} style={{ marginBottom: 56 }}>
            <div className="stack" style={{ gap: 16 }}>
              <p className="eyebrow">{homePage.advocacyEyebrow}</p>
              <h2 className="h2">{homePage.advocacyTitle}</h2>
            </div>
            <Link href="/our-work" className="text-link">{homePage.advocacyButton}</Link>
          </div>
          <div className="poster-grid">
            {posters.slice(0, 4).map((p) => (
              <Link key={p.id} {...ed("projects", p.id)} href={`/our-work/${p.id}`} className="poster">
                <Image src={p.img} alt={`${p.name} poster featuring ${p.lead}`} width={480} height={600} sizes="(max-width: 900px) 50vw, 280px" />
                <span className="label">{p.place}</span>
                <span className="poster-name">{p.name}</span>
                <span className="poster-lead">{p.lead}</span>
              </Link>
            ))}
          </div>
        </section>

        <FocusAreas />

        {/* What we provide */}
        <section className="band-dark">
          <div className="container section stack" style={{ gap: 48 }}>
            <div className="split" {...ed("homePage", homePage.id)} style={{ gap: 32, justifyContent: "space-between" }}>
              <div className="stack" style={{ flex: "1 1 420px", gap: 16 }}>
                <p className="eyebrow eyebrow--light">{homePage.provideEyebrow}</p>
                <h2 className="h2" style={{ color: "#fff" }}>{homePage.provideTitle}</h2>
              </div>
              <p style={{ flex: "1 1 380px", maxWidth: "56ch", alignSelf: "end", color: "var(--on-dark-muted)" }}>{homePage.provideText}</p>
            </div>
            <ol className="stages" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {stages.map((s) => (
                <li key={s.id} {...ed("stages", s.id)} className="stage">
                  <span className="mono" style={{ fontSize: 13, color: "var(--teal-glow)" }}>{homePage.stageWord} {s.n}</span>
                  <span className="stage-title">{s.title}</span>
                  <span className="stage-body">{s.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Impact across Kerala */}
        <section className="band-white">
        <div className="container section split" style={{ gap: 96 }}>
          <div className="stack" {...ed("homePage", homePage.id)} style={{ flex: "1 1 360px" }}>
            <p className="eyebrow">{homePage.impactEyebrow}</p>
            <h2 className="h2">{homePage.impactTitle}</h2>
            <p className="muted" style={{ maxWidth: "50ch" }}>{homePage.impactText}</p>
            <Link href="/our-work" className="text-link">{homePage.impactLink}</Link>
          </div>
          <div className="stack" style={{ flex: "1.4 1 520px", gap: 28 }}>
            {regions.map((r) => (
              <div key={r.id} {...ed("regions", r.id)} className="stack" style={{ gap: 10 }}>
                <div className="region-head">
                  <span>{r.type}</span>
                  <span>{r.places.length}</span>
                </div>
                <p className="reg-places">{r.places.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
        </section>

        {/* Internship band */}
        <section className="container section">
          <div className="media-split">
            <div style={{ flex: "6 1 420px" }}>
              <Image src={homePage.internshipImage} alt="" width={900} height={506} sizes="(max-width: 900px) 100vw, 640px" />
            </div>
            <div className="stack" {...ed("homePage", homePage.id)} style={{ flex: "5 1 360px", gap: 20 }}>
              <p className="eyebrow">{homePage.internshipEyebrow}</p>
              <h2 className="h2">{homePage.internshipTitle}</h2>
              <p className="muted" style={{ maxWidth: "48ch" }}>{homePage.internshipText}</p>
              <div className="btn-row" style={{ paddingTop: 8 }}>
                <Link href="/internship" className="btn btn-primary">{homePage.internshipButton}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container section split" style={{ gap: 120 }}>
          <div className="stack" style={{ flex: "1 1 380px", gap: 20 }}>
            <div className="stack" {...ed("homePage", homePage.id)} style={{ gap: 20 }}>
              <p className="eyebrow">{homePage.contactEyebrow}</p>
              <h2 className="h2">{homePage.contactTitle}</h2>
              <p className="muted" style={{ maxWidth: "46ch" }}>{homePage.contactText}</p>
            </div>
            <div className="stack" style={{ gap: 14, paddingTop: 8 }}>
              <div className="contact-line">
                <span className="label">{siteText.phoneLabel}</span>
                <strong><a {...ed("contact", contact.id)} href={contact.phoneHref} style={{ color: "inherit", textDecoration: "none" }}>{contact.phone}</a></strong>
              </div>
              <div className="contact-line">
                <span className="label">{siteText.emailLabel}</span>
                <strong><a href={`mailto:${contact.email}`} style={{ color: "inherit", textDecoration: "none" }}>{contact.email}</a></strong>
              </div>
            </div>
          </div>
          <ContactForm
            email={contact.email}
            note={fill(siteText.formNote, { email: contact.email })}
            subject={homePage.formSubject}
            submitLabel={homePage.formButton}
            fields={[
              { id: "c-name", label: siteText.formName, autoComplete: "name", required: true },
              { id: "c-phone", label: siteText.phoneLabel, type: "tel", autoComplete: "tel" },
              { id: "c-email", label: siteText.emailLabel, type: "email", autoComplete: "email", wide: true },
              { id: "c-msg", label: siteText.formMessage, type: "textarea", required: true },
            ]}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
