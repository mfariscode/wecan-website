import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { campaignBodies, mediaBodies, mediaLeaders, mediaServices } from "@/lib/data";
import { contact, initials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Media & PR",
  description: "Media management, public relations and election campaigns for MLAs and local self-government bodies in Kerala.",
};

export default function MediaPR() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="container page-hero" style={{ paddingBottom: 64 }}>
          <div className="stack" style={{ flex: "1.1 1 460px", gap: 22 }}>
            <p className="eyebrow" style={{ color: "var(--blue)" }}>Media management &amp; public relations</p>
            <h1 className="h1" style={{ fontSize: "clamp(42px, 5.4vw, 72px)" }}>Strategic communication for leaders and local bodies</h1>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              We have built the public image of MLAs and local self-government bodies across Kerala, from daily media
              relations to high-impact election campaigns. Our work connects leaders with the people they serve.
            </p>
          </div>
          <div style={{ flex: "1 1 440px" }}>
            <Image src="/images/press-conference.jpg" alt="Press conference announcing a We Can programme" width={1400} height={788} priority className="photo" style={{ aspectRatio: "16 / 11", height: "auto", borderRadius: 28 }} sizes="(max-width: 1000px) 100vw, 560px" />
          </div>
        </section>

        <section className="band-white">
          <div className="container grid" style={{ paddingBlock: 80, ["--min" as string]: "240px" }}>
            {mediaServices.map((s) => (
              <div key={s.title} className="stack" style={{ borderTop: "2px solid var(--blue)", paddingTop: 18, gap: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22 }}>{s.title}</span>
                <span className="muted" style={{ fontSize: 16 }}>{s.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="container section stack" style={{ gap: 56 }}>
          <h2 className="h2">Key projects and clients</h2>

          <div className="stack">
            <h3 className="eyebrow" style={{ color: "var(--muted)", fontWeight: 500 }}>Leaders &amp; representatives</h3>
            <div className="grid" style={{ ["--min" as string]: "250px", gap: 14 }}>
              {mediaLeaders.map((l) => (
                <div key={l.name} className="card" style={{ flexDirection: "row", alignItems: "center", padding: 22, borderRadius: 18 }}>
                  <span className="avatar avatar--blue" aria-hidden="true">{initials(l.name.replace("Adv. ", ""))}</span>
                  <span className="person">
                    <strong>{l.name}</strong>
                    <span>{l.role}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="stack">
            <h3 className="eyebrow" style={{ color: "var(--muted)", fontWeight: 500 }}>Government bodies &amp; institutions</h3>
            <div className="grid" style={{ ["--min" as string]: "300px", gap: 14 }}>
              {mediaBodies.map((b) => (
                <div key={b.name} className="stack" style={{ background: "var(--ink)", borderRadius: 18, padding: 26, gap: 8 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "#fff" }}>{b.name}</span>
                  <span className="mono" style={{ fontSize: 13, color: "var(--teal-glow)" }}>{b.work}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="split" style={{ gap: 32, background: "var(--blue-soft)", borderRadius: 28, padding: "40px max(24px, 3vw)" }}>
            <div className="stack" style={{ flex: "1 1 360px", gap: 12 }}>
              <h3 className="h3" style={{ fontSize: 30, lineHeight: 1.1 }}>Election campaigning &amp; candidate profiling</h3>
              <p style={{ color: "var(--ink-2)", maxWidth: "50ch" }}>Extensive video campaigns and candidate profiles for LSGD elections across Kerala.</p>
            </div>
            <div className="chip-row" style={{ flex: "1 1 360px", gap: 10, alignContent: "center" }}>
              {campaignBodies.map((c) => (
                <span key={c} style={{ background: "#fff", borderRadius: 999, padding: "10px 18px", fontWeight: 600 }}>{c}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="container" style={{ paddingBottom: 96 }}>
          <div className="cta cta--blue">
            <div>
              <h2>Plan your next campaign with us</h2>
              <p>Call {contact.phone} or write to {contact.email}</p>
            </div>
            <Link href="/#contact" className="btn btn-white">Send us a message</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
