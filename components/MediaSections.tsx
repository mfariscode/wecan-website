import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import { fill, getSite } from "@/lib/cms";
import { initials } from "@/lib/site";
import { ed } from "@/lib/edit";

export async function VisualStories({ limit, title }: { limit?: number; title?: string }) {
  const { videos, socials, siteText } = await getSite();
  const youtube = siteText.visualLink || socials.find((s) => s.label === "YouTube")?.href || "#";

  return (
    <section id="visual-stories" className="band-dark">
      <div className="container section stack" style={{ gap: 32 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="stack" style={{ gap: 14, maxWidth: 640 }}>
            <p className="eyebrow eyebrow--light">{siteText.visualEyebrow}</p>
            <h2 className="h2" style={{ color: "#fff" }}>{title || siteText.visualTitle}</h2>
            <p style={{ color: "var(--on-dark-muted)" }}>{siteText.visualText}</p>
          </div>
          <a href={youtube} target="_blank" rel="noopener noreferrer" className="btn btn-white">{siteText.visualButton}</a>
        </div>
        <p className="eyebrow" style={{ color: "var(--on-dark-muted)", fontSize: 12 }}>{siteText.visualHint}</p>
        <div className="snap-row">
          {videos.slice(0, limit ?? videos.length).map((v) => (
            <a key={v.url} {...ed("videos", v.id)} href={v.url} target="_blank" rel="noopener noreferrer" aria-label={v.label} className="video-card">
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

export async function GalleryMarquee({ limit, seeAll = false }: { limit?: number; seeAll?: boolean }) {
  const { gallery, siteText } = await getSite();
  const items = gallery.slice(0, limit ?? gallery.length);
  const half = Math.ceil(items.length / 2);
  return (
    <section id="gallery" className="section stack" style={{ gap: 32 }}>
      <div className="container section-head" style={{ marginBottom: 0 }}>
        <div className="stack" style={{ gap: 14 }}>
          <p className="eyebrow">{fill(siteText.galleryEyebrow, { count: gallery.length })}</p>
          <h2 className="h2">{siteText.galleryTitle}</h2>
        </div>
        {seeAll && <Link href="/about#gallery" className="text-link">{fill(siteText.galleryLink, { count: gallery.length })}</Link>}
      </div>
      <div className="stack" style={{ gap: 14 }}>
        <Marquee speed="slow" className="marquee-bleed">
          {items.slice(0, half).map((g) => (
            <Image key={g.src} {...ed("gallery", g.id)} src={g.src} alt={g.alt} width={340} height={230} className="shot gallery-lg" sizes="340px" />
          ))}
        </Marquee>
        <Marquee speed="slow" reverse className="marquee-bleed">
          {items.slice(half).map((g) => (
            <Image key={g.src} {...ed("gallery", g.id)} src={g.src} alt={g.alt} width={280} height={200} className="shot gallery-sm" sizes="280px" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export async function Headlines({ limit, seeAll = false }: { limit?: number; seeAll?: boolean }) {
  const { headlines, siteText } = await getSite();

  return (
    <section id="headlines" className="band-white">
      <div className="container section stack" style={{ gap: 24 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div className="stack" style={{ gap: 14 }}>
            <p className="eyebrow">{fill(siteText.headlinesEyebrow, { count: headlines.length })}</p>
            <h2 className="h2">{siteText.headlinesTitle}</h2>
          </div>
          {seeAll && <Link href="/about#headlines" className="text-link">{fill(siteText.headlinesLink, { count: headlines.length })}</Link>}
        </div>
        <Marquee speed="slow" className="marquee-clips">
          {headlines.slice(0, limit ?? headlines.length).map((n) => (
            <Image key={n.src} {...ed("headlines", n.id)} src={n.src} alt={n.alt} width={210} height={270} className="clip" sizes="210px" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export async function PartnerLogos() {
  const { logos, siteText } = await getSite();

  return (
    <section className="container partners partners-wrap">
      <p className="partner-cap">{siteText.partnersTitle}</p>
      <Marquee speed="slow" className="partner-marquee">
        {logos.map((l) => (
          <span key={l.src} {...ed("logos", l.id)}>
            <Image src={l.src} alt={l.alt} width={150} height={64} />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

export async function Testimonials({ title, alt = false, count = 4 }: { title?: string; alt?: boolean; count?: number }) {
  const { quotes, siteText } = await getSite();
  const [first, ...rest] = quotes;
  if (!first) return null;
  const caption = (q: (typeof quotes)[number]) => (
    <figcaption>
      <Image src={q.img} alt="" width={64} height={64} className="avatar" />
      <span className="person">
        <strong>{q.name}</strong>
        <span>{q.role}</span>
      </span>
    </figcaption>
  );

  return (
    <section className={alt ? "band-white" : undefined}>
      <div className="container section stack" style={{ gap: 56 }}>
        <div className="stack" style={{ gap: 16 }}>
          <p className="eyebrow">{siteText.testimonialsEyebrow}</p>
          <h2 className="h2">{title || siteText.testimonialsTitle}</h2>
        </div>
        <div className="tq">
          <figure {...ed("quotes", first.id)}>
            <blockquote className="tq-big">“{first.text}”</blockquote>
            {caption(first)}
          </figure>
          <div className="tq-side">
            {rest.slice(0, count - 1).map((q) => (
              <figure key={q.name} {...ed("quotes", q.id)}>
                <blockquote style={{ margin: 0 }}><p>“{q.text}”</p></blockquote>
                {caption(q)}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Team({ title }: { title?: string }) {
  const { team, siteText } = await getSite();

  return (
    <section id="team" className="container section">
      <div className="section-head" style={{ marginBottom: 56 }}>
        <div className="stack" style={{ gap: 16 }}>
          <p className="eyebrow">{siteText.teamEyebrow}</p>
          <h2 className="h2">{title || siteText.teamTitle}</h2>
        </div>
        <p className="muted" style={{ maxWidth: "44ch" }}>{siteText.teamText}</p>
      </div>
      <ul className="team-grid">
        {team.map(({ id, name, role, photo }) => (
          <li key={name} {...ed("team", id)}>
            {photo ? <Image src={photo} alt="" width={240} height={240} /> : <span className="ini" aria-hidden="true">{initials(name)}</span>}
            <b>{name}</b>
            <span className="r">{role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
