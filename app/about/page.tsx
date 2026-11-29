import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GalleryMarquee, Headlines, PartnerLogos, Team, Testimonials, VisualStories } from "@/components/MediaSections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Our story: young social innovators from RGNIYD working with elected leaders for socio-economic development in Kerala.",
};

const founders = [
  { name: "Akhil Kuriyan", role: "CEO", title: "Chief Executive Officer", src: "/images/live/founder-akhil.png", w: 280, h: 240 },
  { name: "Suhail V A", role: "COO", title: "Chief Operating Officer", src: "/images/live/founder-suhail.png", w: 224, h: 215 },
  { name: "Sharjet K V", role: "HR", title: "Human Resources", src: "/images/live/founder-sharjet.png", w: 320, h: 230 },
];

const chapters = [
  {
    label: "Where we trained",
    title: "Rajiv Gandhi National Institute of Youth Development",
    body: "We graduated with expertise in development policy, social innovation, entrepreneurship and local governance, plus real practice in policy formulation, field research and stakeholder engagement.",
    icon: "M2 9l10-5 10 5-10 5L2 9zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  },
  {
    label: "Where we started",
    title: "Vibrant Community Action Network",
    body: "At VCAN we saw grassroots development work across many kinds of communities. Inspired by it, three of us came together and formed We Can, focused on socio-economic progress.",
    icon: "M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    label: "What drives us",
    title: "Research-backed social change",
    body: "A team of young professionals skilled in social research backs every initiative, so each one is informed, has impact and inspires real collaboration with government.",
    icon: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  },
];

const journey = [
  { n: "1", title: "Trained at RGNIYD", body: "Development policy, social innovation, entrepreneurship and local governance, learned through field practice." },
  { n: "2", title: "Grassroots at VCAN", body: "Our first work with the Vibrant Community Action Network showed us development across diverse communities." },
  { n: "3", title: "We Can is founded", body: "Three of us came together around one focus: socio-economic progress for every community." },
  { n: "4", title: "A growing team", body: "Young professionals skilled in social research now back 25 projects across Kerala." },
];

const expertise = [
  { title: "Development policy", body: "Evidence-based policy that answers local needs." },
  { title: "Social innovation", body: "Unconventional programmes that fit each community." },
  { title: "Entrepreneurship", body: "Skills and pathways that build livelihoods." },
  { title: "Local governance", body: "Working inside panchayats, municipalities and assemblies." },
];

export default function About() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="container page-hero" style={{ paddingBottom: 64 }}>
          <div className="stack" style={{ flex: "1 1 460px", gap: 22 }}>
            <p className="eyebrow">About us · Our story</p>
            <h1 className="h1">Committed to helping communities reach their dreams</h1>
            <p className="lead">
              We Can is a team of young social innovators from the alumni of the Rajiv Gandhi National Institute of Youth
              Development (RGNIYD), bringing socio-economic development to communities through elected leaders and local
              governments.
            </p>
          </div>
          <div style={{ flex: "1 1 480px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            <Image src="/images/live/team-group.png" alt="The We Can team together outside a campus building" width={809} height={604} priority style={{ gridColumn: "1 / -1", width: "100%", height: "auto" }} sizes="(max-width: 1000px) 100vw, 600px" />
            <Image src="/images/kasaragod-field.jpg" alt="We Can team members on a field visit in Kasaragod" width={1400} height={933} className="photo" style={{ aspectRatio: "4 / 3", height: "auto" }} sizes="300px" />
            <Image src="/images/kannur-cleanup.jpg" alt="Volunteers at the Kannur coastal clean-up" width={1400} height={933} className="photo" style={{ aspectRatio: "4 / 3", height: "auto" }} sizes="300px" />
          </div>
        </section>

        <section className="story">
          <div className="container story-inner">
            <div className="story-head">
              <p className="eyebrow eyebrow--light">The We Can legacy</p>
              <h2 className="story-title">Expertise, joined with the energy of youth</h2>
              <p className="story-lead">
                Established expertise combined with youthful energy is a powerful force for social change. Three RGNIYD
                graduates started We Can to prove it.
              </p>
            </div>

            <div className="story-founders">
              <span className="story-kicker">The founders</span>
              <ul className="founder-list">
                {founders.map((f) => (
                  <li key={f.name} className="founder-card">
                    <span className="founder-ring">
                      <Image src={f.src} alt={`${f.name}, ${f.role} of We Can`} width={f.w} height={f.h} className="founder-photo" />
                    </span>
                    <h3 className="founder-name">{f.name}</h3>
                    <span className="founder-role">{f.role}</span>
                    <span className="founder-title">{f.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="story-path">
              <h3 className="story-path-title">How three graduates became We Can</h3>
              <ol className="story-steps">
                {chapters.map((c, i) => (
                  <li key={c.label} className="story-step">
                    <span className="story-node" aria-hidden="true">{i + 1}</span>
                    <span className="story-step-label">{c.label}</span>
                    <h3 className="story-step-title">{c.title}</h3>
                    <p>{c.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="container section stack" style={{ gap: 40 }}>
          <h2 className="h2">How we got here</h2>
          <ol className="stats" style={{ listStyle: "none", margin: 0, padding: 0, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {journey.map((j) => (
              <li key={j.n} className="stack" style={{ padding: "24px 24px 8px 0", gap: 10 }}>
                <span className="mono" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--teal)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{j.n}</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{j.title}</span>
                <span className="muted" style={{ fontSize: 16 }}>{j.body}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="band-dark">
          <div className="container section split" style={{ alignItems: "center", gap: 48 }}>
            <div className="stack" style={{ flex: "1 1 300px", gap: 14 }}>
              <p className="eyebrow eyebrow--light">Our vision</p>
              <h2 className="h2" style={{ color: "#fff", fontSize: "clamp(30px, 3.4vw, 44px)" }}>Empowered communities, a prosperous future for all</h2>
            </div>
            <p style={{ flex: "1.5 1 480px", fontSize: 22, lineHeight: 1.55, color: "#dfe6ff", maxWidth: "60ch" }}>
              We see a future where our commitment to socio-economic development helps communities empower themselves. We
              work with elected representatives and government bodies to deliver targeted help, so every citizen can thrive
              and each person’s potential, and the community’s, is unlocked.
            </p>
          </div>
        </section>

        <section className="container section">
          <div className="section-head">
            <h2 className="h2">What we bring</h2>
            <p className="muted" style={{ maxWidth: "44ch" }}>Trained at RGNIYD, the national institute for youth development, in four disciplines.</p>
          </div>
          <div className="grid" style={{ ["--min" as string]: "240px" }}>
            {expertise.map((e) => (
              <div key={e.title} className="focus-card" style={{ minHeight: 0, gap: 10 }}>
                <span className="focus-name">{e.title}</span>
                <span className="muted" style={{ fontSize: 16 }}>{e.body}</span>
              </div>
            ))}
          </div>
        </section>

        <VisualStories />
        <GalleryMarquee />
        <Headlines />
        <Team />
        <PartnerLogos />
        <Testimonials title="What leaders say about us" />

        <section className="container" style={{ paddingBottom: 96 }}>
          <div className="cta cta--teal">
            <div>
              <h2>See what we’ve built together</h2>
              <p>25 projects with MLAs, MPs and local bodies across Kerala.</p>
            </div>
            <div className="btn-row">
              <Link href="/our-work" className="btn btn-white">Explore our work</Link>
              <Link href="/internship" className="btn btn-ghost-light">Join with us</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
