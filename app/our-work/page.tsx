import type { Metadata } from "next";
import Link from "next/link";
import { GalleryMarquee, Headlines, VisualStories } from "@/components/MediaSections";
import ProjectList from "@/components/ProjectList";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: "25 social programmes designed and run with MLAs, MPs and local bodies across Kerala.",
};

export default function OurWork() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="band-dark">
          <div className="container" style={{ paddingBlock: "88px 72px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-end" }}>
            <div className="stack" style={{ flex: "1.6 1 520px", minWidth: 0, gap: 22 }}>
              <p className="eyebrow eyebrow--light">Our work · 25 projects</p>
              <h1 className="h1" style={{ color: "#fff" }}>Helping elected leaders turn ideas into programmes</h1>
            </div>
            <p style={{ flex: "1 1 340px", minWidth: 0, fontSize: 19, color: "var(--on-dark-muted)", maxWidth: "46ch" }}>
              Change across the coast of Kerala, one constituency at a time. Each project below was designed and run with an
              MLA, MP or local body.
            </p>
          </div>
        </section>

        <section className="container stack" style={{ paddingBlock: "48px 96px", gap: 32 }}>
          <ProjectList />
        </section>

        <VisualStories title="Key visual stories" />
        <GalleryMarquee />
        <Headlines />

        <section className="container section">
          <div className="cta cta--teal">
            <div>
              <h2>Want a programme like these in your constituency?</h2>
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
