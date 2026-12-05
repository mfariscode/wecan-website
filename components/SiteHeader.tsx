import SiteHeaderClient from "@/components/SiteHeaderClient";
import { getSite } from "@/lib/cms";

type Props = { dark?: boolean; ctaHref?: string; ctaLabel?: string };

export default async function SiteHeader({ ctaLabel, ...props }: Props) {
  const { navItems, siteText } = await getSite();
  return <SiteHeaderClient navItems={navItems} siteName={siteText.siteName} ctaLabel={ctaLabel || siteText.headerButton} {...props} />;
}
