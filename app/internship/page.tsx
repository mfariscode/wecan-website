import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { programmes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Internship",
  description: "Internships and volunteer programmes in social work, field research and local governance across Kerala.",
};

const highlights = [
  { value: "8", title: "Programmes run", body: "From Kasaragod in 2021 to the UNESCO Learning City in Thrissur." },
  { value: "400", title: "Students trained at Genesis", body: "A two-day camp on needs assessment for the KREA Commune project." },
  { value: "600+", title: "Students reached by interns", body: "Through CUET orientation sessions led by Malayalam University interns." },
];

const perks = ["Open to students from any university", "Field work, research and admin roles", "Volunteer programme also available"];

export default function Internship() {
  return (
    <>
      <SiteHeader ctaHref="#apply" ctaLabel="Apply now" />
      <main>
        <section className="container page-hero">
          <div className="stack" style={{ flex: "1 1 440px", gap: 22 }}>
            <p className="eyebrow">Internships &amp; volunteer programmes</p>
            <h1 className="h1">Learn how change gets made</h1>
            <p className="lead" style={{ maxWidth: "50ch" }}>
              Train with us in social work, field visits and administration alongside MLAs and local bodies. You leave
              knowing how governance works, from the grama panchayat to the Rajya Sabha.
            </p>
            <div className="btn-row" style={{ paddingTop: 6 }}>
              <Link href="#apply" className="btn btn-primary">Apply for an internship</Link>
              <Link href="#programmes" className="btn btn-outline">Past programmes</Link>
            </div>
          </div>
          <div style={{ flex: "1 1 480px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            <Image src="/images/assembly-interns.jpg" alt="Interns outside the Kerala Legislative Assembly during Walk with MLA" width={1400} height={788} priority className="photo" style={{ gridColumn: "1 / -1", aspectRatio: "16 / 9", height: "auto", borderRadius: 24 }} sizes="(max-width: 1000px) 100vw, 600px" />
            <Image src="/images/kasaragod-field.jpg" alt="Kasaragod interns on a field visit" width={1400} height={933} className="photo" style={{ aspectRatio: "4 / 3", height: "auto" }} sizes="300px" />
            <Image src="/images/orientation.jpg" alt="Interns delivering a CUET orientation session" width={1400} height={933} className="photo" style={{ aspectRatio: "4 / 3", height: "auto" }} sizes="300px" />
          </div>
        </section>

        <section className="band-dark">
          <div className="container grid" style={{ paddingBlock: 72, gap: 32 }}>
            {highlights.map((h) => (
              <div key={h.title} className="stack" style={{ gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 52, color: "var(--teal-glow)", lineHeight: 1 }}>{h.value}</span>
                <span style={{ fontWeight: 600, color: "#fff", fontSize: 19 }}>{h.title}</span>
                <span style={{ color: "var(--on-dark-muted)", fontSize: 16 }}>{h.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="programmes" className="container section">
          <div className="section-head">
            <h2 className="h2">Past internship programmes</h2>
            <p className="muted" style={{ maxWidth: "44ch" }}>Every intern works on a live project with a real client: a panchayat, a district office or an MLA.</p>
          </div>
          <div className="grid" style={{ ["--min" as string]: "340px", gap: 20 }}>
            {programmes.map((p) => (
              <article key={p.name} className="card" style={{ padding: "12px 12px 28px" }}>
                <Image src={p.img} alt={`${p.name} internship`} width={800} height={500} className="photo" style={{ aspectRatio: "16 / 10", height: "auto", borderRadius: 14, marginBottom: 4 }} sizes="(max-width: 760px) 100vw, 400px" />
                <div className="stack" style={{ padding: "0 16px", gap: 14 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
                    <span className="label">{p.place}</span>
                    <span className="mono muted" style={{ fontSize: 12 }}>{p.when}</span>
                  </div>
                  <h3 className="h3">{p.name}</h3>
                  <p style={{ color: "var(--ink-2)", fontSize: 16 }}>{p.text}</p>
                  <span className="chip" style={{ alignSelf: "flex-start" }}>{p.fact}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="apply" className="band-white">
          <div className="container section split">
            <div className="stack" style={{ flex: "1 1 360px" }}>
              <p className="eyebrow">Apply</p>
              <h2 className="h2">Start your social impact journey</h2>
              <p className="muted" style={{ maxWidth: "46ch" }}>Tell us who you are and what you want to learn. We match interns to live projects as they open.</p>
              <ul className="stack" style={{ gap: 10, paddingTop: 6, listStyle: "none", margin: 0, padding: 0 }}>
                {perks.map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal-text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm
              soft
              subject="Internship application"
              submitLabel="Submit application"
              fields={[
                { id: "a-name", label: "Name", autoComplete: "name", required: true },
                { id: "a-email", label: "Email", type: "email", autoComplete: "email", required: true },
                { id: "a-phone", label: "Phone", type: "tel", autoComplete: "tel" },
                { id: "a-college", label: "College or university" },
                { id: "a-msg", label: "Why do you want to join?", type: "textarea" },
              ]}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
