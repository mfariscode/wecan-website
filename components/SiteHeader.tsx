import SiteHeaderClient from "@/components/SiteHeaderClient";
import { getSite } from "@/lib/cms";

type Props = { dark?: boolean; ctaHref?: string; ctaLabel?: string };

export default async function SiteHeader({ ctaLabel, ctaHref, ...props }: Props) {
  const { navItems, siteText } = await getSite();
  return (
    <SiteHeaderClient
      navItems={navItems}
      siteName={siteText.siteName}
      logo={siteText.logo}
      logoWhite={siteText.logoWhite}
      ctaLabel={ctaLabel || siteText.headerButton}
      ctaHref={ctaHref || siteText.headerButtonLink || "/#contact"}
      {...props}
    />
  );
}
