import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { fill, formatLives, getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = (await getSite()).projects.find((x) => x.id === id);
  return p ? { title: p.name, description: p.text } : {};
}

export default async function ProjectDetail({ params }: Props) {
  const { id } = await params;
  const { contact, projects, focusAreas, projectPage, siteText } = await getSite();
  const p = projects.find((x) => x.id === id);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const areaNames = (ids: string[]) => ids.map((id) => focusAreas.find((f) => String(f.id) === id)?.name).filter(Boolean) as string[];

  return (
    <>
      <main>
        <div style={{ background: "#0c1638" }}>
          <SiteHeader dark />
        </div>

        <section className="container pdx" {...ed("projects", p.id)}>
          <div>
            <Link href="/our-work" className="pdx-back">{projectPage.backLink}</Link>
            <p className="pdx-tags"><span>{p.body}</span><span>{p.place}</span></p>
            <h1>{p.name}</h1>
            <p className="pdx-lead">{p.lead}</p>
            <p className="pdx-text">{p.text}</p>
            {(p.facts.length > 0 || p.lives > 0) && (
              <div className="pdx-facts">
                {p.lives > 0 && <div><b>{formatLives(p.lives)}</b><span>{siteText.livesLabel}</span></div>}
                {p.facts.map((f) => {
                  const [first, ...rest] = f.split(" ");
                  return /\d/.test(first) && rest.length ? <div key={f}><b>{first}</b><span>{rest.join(" ")}</span></div> : <div key={f}><b style={{ fontSize: 22 }}>{f}</b></div>;
                })}
              </div>
            )}
          </div>
          {p.img && <Image src={p.img} alt={`${p.name} poster featuring ${p.lead}`} width={760} height={950} priority sizes="(max-width: 900px) 100vw, 480px" className="pdx-poster" />}
        </section>

        <section className="band-white">
          <div className="container pd-programs">
            <div className="pd-programs-head">
              <div className="stack" style={{ gap: 16 }}>
                <p {...ed("projectPage", projectPage.id)} className="eyebrow">{projectPage.programsEyebrow}</p>
                <h2 className="h2">{p.programs.length ? `${p.programs.length} ${p.programs.length === 1 ? projectPage.programWord : projectPage.programsWord}` : projectPage.programsHeading}</h2>
              </div>
            </div>
            {p.programs.length ? (
              <div className="program-grid">
                {p.programs.map((x) => (
                  <article key={x.id} id={`program-${x.id}`} {...ed("programs", x.id)} className="program-card">
                    {x.img && (
                      <div className="program-media">
                        <Image src={x.img} alt="" width={640} height={400} sizes="(max-width: 600px) 100vw, 360px" />
                      </div>
                    )}
                    <div className="program-body">
                      {areaNames(x.focusAreaIds).length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{areaNames(x.focusAreaIds).map((n) => <span key={n} className="body-tag label">{n}</span>)}</div>}
                      <h3>{x.name}</h3>
                      {x.text && <p>{x.text}</p>}
                      {x.lives != null && <span className="lives"><strong>{formatLives(x.lives)}</strong> {siteText.livesLabel}</span>}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="muted">{projectPage.programsEmpty}</p>
            )}
          </div>
        </section>

        {next && (
          <section className="container section" style={{ paddingBottom: 0 }}>
            <p className="label">{projectPage.nextLabel}</p>
            <div className="next-project">
              <h2 className="h2">{next.name}</h2>
              <Link href={`/our-work/${next.id}`} className="btn btn-outline">{projectPage.nextButton}</Link>
            </div>
          </section>
        )}

        <section className="container section">
          <div className="cta">
            <div {...ed("projectPage", projectPage.id)}>
              <h2>{projectPage.ctaTitle}</h2>
              <p style={{ marginTop: 16 }}>{fill(siteText.callLine, { phone: contact.phone, email: contact.email })}</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">{projectPage.ctaButton}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
