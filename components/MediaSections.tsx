import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import { gallery, headlines, logos, quotes, team, videos } from "@/lib/data";
import { initials, socials } from "@/lib/site";

const youtube = socials.find((s) => s.label === "YouTube")!.href;

export function VisualStories({ limit = videos.length, title = "Discover the key visual stories" }: { limit?: number; title?: string }) {
  return (
    <section id="visual-stories" className="band-dark">
      <div className="container section stack" style={{ gap: 32 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 640 }}>
            <p className="eyebrow eyebrow--light">Visual stories</p>
            <h2 className="h2" style={{ color: "#fff" }}>{title}</h2>
            <p style={{ color: "var(--on-dark-muted)" }}>
              Explore our journey visually. We bring impactful programmes that help develop society nationwide.
            </p>
          </div>
          <a href={youtube} target="_blank" rel="noopener noreferrer" className="btn btn-white">Subscribe on YouTube</a>
        </div>
        <p className="eyebrow" style={{ color: "var(--on-dark-muted)", fontSize: 12 }}>Swipe or scroll sideways →</p>
        <div className="snap-row">
          {videos.slice(0, limit).map((v) => (
            <a key={v.url} href={v.url} target="_blank" rel="noopener noreferrer" aria-label={v.label} className="video-card">
              <Image src={v.src} alt="" width={840} height={473} sizes="(max-width: 600px) 82vw, 420px" />
              <span className="play" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryMarquee({ limit = gallery.length, seeAll = false }: { limit?: number; seeAll?: boolean }) {
  const items = gallery.slice(0, limit);
  const half = Math.ceil(items.length / 2);
  return (
    <section id="gallery" className="container section stack" style={{ gap: 32 }}>
      <div className="section-head" style={{ marginBottom: 0 }}>
        <div className="stack" style={{ gap: 14 }}>
          <p className="eyebrow">Gallery · {gallery.length} photos</p>
          <h2 className="h2">Inspiring visions: a visual journey</h2>
        </div>
        {seeAll && <Link href="/about#gallery" className="text-link">See all {gallery.length} photos →</Link>}
      </div>
      <div className="stack" style={{ gap: 14 }}>
        <Marquee speed="slow">
          {items.slice(0, half).map((g) => (
            <Image key={g.src} src={g.src} alt={g.alt} width={340} height={230} className="shot gallery-lg" sizes="340px" />
          ))}
        </Marquee>
        <Marquee speed="slow" reverse>
          {items.slice(half).map((g) => (
            <Image key={g.src} src={g.src} alt={g.alt} width={280} height={200} className="shot gallery-sm" sizes="280px" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export function Headlines({ limit = headlines.length, seeAll = false }: { limit?: number; seeAll?: boolean }) {
  return (
    <section id="headlines" className="band-white">
      <div className="container section stack" style={{ gap: 24 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="stack" style={{ gap: 14 }}>
            <p className="eyebrow">In the news · {headlines.length} clippings</p>
            <h2 className="h2">Stories that made headlines</h2>
          </div>
          {seeAll && <Link href="/about#headlines" className="text-link">All {headlines.length} clippings →</Link>}
        </div>
        <Marquee speed="slow" className="marquee-clips">
          {headlines.slice(0, limit).map((n) => (
            <Image key={n.src} src={n.src} alt={n.alt} width={210} height={270} className="clip" sizes="210px" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export function PartnerLogos() {
  return (
    <section className="partners">
      <div className="container stack" style={{ paddingBlock: 72, gap: 32 }}>
        <h2 className="h2" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>Trusted by 50+ organisations nationwide</h2>
        <Marquee speed="fast">
          {logos.map((l) => (
            <span key={l.src} className="logo-tile">
              <Image src={l.src} alt={l.alt} width={150} height={64} style={{ objectFit: "contain", width: "auto", maxWidth: "100%", maxHeight: 64 }} />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export function Testimonials({ title = "What leaders say" }: { title?: string }) {
  return (
    <section className="container section stack" style={{ gap: 40 }}>
      <div className="stack" style={{ gap: 14 }}>
        <p className="eyebrow">Testimonials</p>
        <h2 className="h2">{title}</h2>
      </div>
      <div className="grid" style={{ ["--min" as string]: "320px", gap: 20 }}>
        {quotes.map((q) => (
          <figure key={q.name} className="quote" style={{ background: "var(--paper)", border: "1px solid var(--line)" }}>
            <blockquote>“{q.text}”</blockquote>
            <figcaption>
              <Image src={q.img} alt="" width={52} height={52} className="avatar" style={{ objectPosition: "top" }} />
              <span className="person">
                <strong>{q.name}</strong>
                <span>{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Team({ title = "Meet our talented team" }: { title?: string }) {
  return (
    <section id="team" className="container section">
      <div className="section-head">
        <h2 className="h2">{title}</h2>
        <p className="muted" style={{ maxWidth: "44ch" }}>Our dedicated team works behind the scenes to bring our projects to life.</p>
      </div>
      <ul className="grid" style={{ ["--min" as string]: "220px", gap: 12, listStyle: "none", margin: 0, padding: 0 }}>
        {team.map(([name, role, photo]) => (
          <li key={name} className="member">
            {photo ? (
              <Image src={`/images/live/${photo}`} alt="" width={56} height={56} className="avatar avatar--photo" />
            ) : (
              <span className="avatar avatar--soft avatar--photo" aria-hidden="true">{initials(name)}</span>
            )}
            <span className="person">
              <strong style={{ fontSize: 15 }}>{name}</strong>
              <span style={{ fontSize: 13 }}>{role}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
