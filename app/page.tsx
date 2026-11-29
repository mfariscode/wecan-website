import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import FocusAreas from "@/components/FocusAreas";
import Marquee from "@/components/Marquee";
import { GalleryMarquee, Headlines, PartnerLogos, Team, Testimonials, VisualStories } from "@/components/MediaSections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { posterOrder, projectImg, projects, regions, stages, stats } from "@/lib/data";
import { contact } from "@/lib/site";

const posters = posterOrder.map((id) => projects.find((p) => p.id === id)!);

export default function Home() {
  return (
    <>
      {/* Nav + hero share the animated gradient */}
      <section className="hero">
        <div className="blob blob-a" aria-hidden="true" />
        <div className="blob blob-b" aria-hidden="true" />
        <SiteHeader dark />
        <div className="container hero-body">
          <div className="hero-copy">
            <p className="hero-pill rise">
              <span className="pulse-dot" aria-hidden="true" />
              Young social innovators · RGNIYD alumni · Kerala
            </p>
            <h1 className="hero-title rise d1">
              Empowering change for <span className="shine">progressive</span> impact.
            </h1>
            <p className="hero-lead rise d2">
              We Can works with elected leaders and local governments to design and run social programmes that reach
              students, families and whole constituencies across Kerala.
            </p>
            <div className="btn-row rise d3" style={{ paddingTop: 8 }}>
              <Link href="/our-work" className="btn btn-white">See our 25 projects</Link>
              <Link href="/internship" className="btn btn-ghost-light">Join an internship</Link>
            </div>
          </div>
          <div className="hero-media rise d4">
            <div className="float">
              <Image
                src="/images/hero-palakkad.jpg"
                alt="Students gathered for the Smart Brigade programme at a higher secondary school in Palakkad"
                width={1400}
                height={1050}
                priority
                sizes="(max-width: 1000px) 100vw, 600px"
              />
            </div>
            <div className="photo-chip">
              <span className="label">Palakkad LAC</span>
              <strong>Smart Brigade · 500+ students across 39 schools and colleges</strong>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* Stats */}
        <section aria-label="Impact in numbers" className="container" style={{ paddingBlock: "56px 72px" }}>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Innovative advocacy: all 25 project posters */}
        <section className="band-white">
          <div className="container section-head" style={{ paddingTop: 96, marginBottom: 40 }}>
            <div className="stack" style={{ gap: 14 }}>
              <p className="eyebrow">Innovative advocacy</p>
              <h2 className="h2">25 projects with Kerala’s leaders</h2>
            </div>
            <Link href="/our-work" className="btn btn-dark">See every project</Link>
          </div>
          <div style={{ paddingBottom: 96 }}>
            <Marquee speed="slow">
              {posters.map((p) => (
                <Link key={p.id} href={`/our-work#${p.id}`} className="poster">
                  <Image src={projectImg(p.id)} alt={`${p.name} poster featuring ${p.lead}`} width={240} height={300} className="shot" sizes="240px" />
                  <span className="label">{p.place}</span>
                  <span className="poster-name">{p.name}</span>
                  <span className="muted" style={{ fontSize: 14, lineHeight: 1.35 }}>{p.lead}</span>
                </Link>
              ))}
            </Marquee>
          </div>
        </section>

        <FocusAreas />

        {/* What we provide */}
        <section className="band-dark">
          <div className="container section stack" style={{ gap: 48 }}>
            <div className="split" style={{ gap: 32, justifyContent: "space-between" }}>
              <div className="stack" style={{ flex: "1 1 420px", gap: 16 }}>
                <p className="eyebrow eyebrow--light">What we provide</p>
                <h2 className="h2" style={{ color: "#fff" }}>Strategic leadership solutions for elected representatives</h2>
              </div>
              <p style={{ flex: "1 1 380px", maxWidth: "56ch", alignSelf: "end", color: "var(--on-dark-muted)" }}>
                We work alongside elected representatives and government bodies to deliver targeted help, so every citizen in
                a constituency has a fair chance to thrive. Each programme moves through the same four stages.
              </p>
            </div>
            <ol className="stages" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {stages.map((s) => (
                <li key={s.n} className="stage">
                  <span className="mono" style={{ fontSize: 13, color: "var(--teal-glow)" }}>Stage {s.n}</span>
                  <span className="stage-title">{s.title}</span>
                  <span className="stage-body">{s.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Impact across Kerala */}
        <section className="container section split">
          <div className="stack" style={{ flex: "1 1 360px" }}>
            <p className="eyebrow">Impact across Kerala</p>
            <h2 className="h2">From Manjeshwar to Kundara</h2>
            <p className="muted" style={{ maxWidth: "50ch" }}>
              We combine research-driven solutions with the energy of youth. Working closely with government bodies and
              elected representatives, we have run programmes in constituencies and local bodies from the far north of
              Kasaragod to Kollam in the south.
            </p>
            <Link href="/our-work" className="text-link">Browse projects by constituency →</Link>
          </div>
          <div className="stack" style={{ flex: "1.4 1 520px", gap: 28 }}>
            {regions.map((r) => (
              <div key={r.type} className="stack" style={{ gap: 12 }}>
                <div className="region-head">
                  <span>{r.type}</span>
                  <span className="mono muted" style={{ fontSize: 13, fontWeight: 400 }}>{r.places.length}</span>
                </div>
                <div className="chip-row">
                  {r.places.map((p) => <span key={p} className="tag">{p}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Internship band */}
        <section className="container section">
          <div style={{ background: "var(--teal-soft)", borderRadius: 32, overflow: "hidden", display: "flex", flexWrap: "wrap" }}>
            <div className="stack" style={{ flex: "1 1 440px", minWidth: 0, padding: "56px max(24px, 4vw)", justifyContent: "center" }}>
              <p className="eyebrow" style={{ color: "var(--teal-deep)" }}>Pathways to impact</p>
              <h2 className="h2" style={{ fontSize: "clamp(32px, 3.6vw, 46px)" }}>Learn governance from the panchayat to the Rajya Sabha</h2>
              <p style={{ color: "var(--ink-2)", maxWidth: "50ch" }}>
                Our interns do field visits, need assessments and administrative work beside MLAs and local bodies. Eight
                programmes so far, from Kasaragod commerce projects to the UNESCO Learning City in Thrissur.
              </p>
              <div className="btn-row" style={{ paddingTop: 6 }}>
                <Link href="/internship" className="btn btn-primary">See internship programmes</Link>
              </div>
            </div>
            <div style={{ flex: "1 1 420px", minWidth: 0, minHeight: 360, position: "relative" }}>
              <Image src="/images/assembly-interns.jpg" alt="Walk with MLA interns outside the Kerala Legislative Assembly" fill style={{ objectFit: "cover" }} sizes="(max-width: 900px) 100vw, 600px" />
            </div>
          </div>
        </section>

        <VisualStories limit={8} title="Watch our programmes in action" />
        <GalleryMarquee limit={12} seeAll />
        <Headlines limit={8} seeAll />
        <Testimonials />
        <Team title="The team behind the work" />
        <PartnerLogos />

        {/* Contact */}
        <section id="contact" className="container section split">
          <div className="stack" style={{ flex: "1 1 380px", gap: 20 }}>
            <p className="eyebrow">Contact</p>
            <h2 className="h2">Plan a programme for your constituency</h2>
            <p className="muted" style={{ maxWidth: "46ch" }}>Tell us about your community and what you want to change.</p>
            <div className="stack" style={{ gap: 14, paddingTop: 8 }}>
              <div className="contact-line">
                <span className="label">Phone</span>
                <strong><a href={contact.phoneHref} style={{ color: "inherit", textDecoration: "none" }}>{contact.phone}</a></strong>
              </div>
              <div className="contact-line">
                <span className="label">Email</span>
                <strong><a href={`mailto:${contact.email}`} style={{ color: "inherit", textDecoration: "none" }}>{contact.email}</a></strong>
              </div>
            </div>
          </div>
          <ContactForm
            subject="Enquiry from the We Can website"
            submitLabel="Send message"
            fields={[
              { id: "c-name", label: "Name", autoComplete: "name", required: true },
              { id: "c-phone", label: "Phone", type: "tel", autoComplete: "tel" },
              { id: "c-email", label: "Email", type: "email", autoComplete: "email", wide: true },
              { id: "c-msg", label: "Message", type: "textarea", required: true },
            ]}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
