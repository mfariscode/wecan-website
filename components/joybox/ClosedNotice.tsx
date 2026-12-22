import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";
import { ed } from "@/lib/edit";

/** Shown on /joybox and /joybox/register while the campaign is switched off in the CMS. */
export default function ClosedNotice({ t, id }: { t: Record<string, string>; id?: string | number }) {
  return (
    <>
      <main>
        <PageHero copyProps={ed("joyboxPage", id)}>
          <p className="ph-eyebrow">{t.closedEyebrow}</p>
          <h1 className="ph-title">{t.closedTitle}</h1>
          <p className="ph-lead">{t.closedMessage}</p>
          <div className="ph-actions">
            <Link href="/" className="btn btn-white">{t.closedButton}</Link>
          </div>
        </PageHero>
      </main>
      <SiteFooter />
    </>
  );
}
