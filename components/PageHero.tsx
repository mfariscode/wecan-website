import SiteHeader from "@/components/SiteHeader";

type Props = {
  /** Left column: eyebrow, title, lead, actions. */
  children: React.ReactNode;
  /** Right column: one photo card, a big number, or nothing. */
  visual?: React.ReactNode;
  /** Visual-editor attributes for the copy block. */
  copyProps?: object;
  /** Overrides the top-bar button (otherwise the site-wide one). */
  ctaLabel?: string;
  ctaHref?: string;
};

/** The shared top of every inner page: dark grainy block with the site header, copy left, one visual right. */
export default function PageHero({ children, visual, copyProps, ctaLabel, ctaHref }: Props) {
  return (
    <section className="ph">
      <div className="ph-deco" aria-hidden="true">
        <span className="ph-dots" />
        <span className="ph-ring" />
        <span className="ph-ring ph-ring--dash" />
        <span className="ph-dot ph-dot--a" />
        <span className="ph-dot ph-dot--b" />
        <span className="ph-sq" />
      </div>
      <div className="grain" aria-hidden="true" />
      <SiteHeader dark ctaLabel={ctaLabel} ctaHref={ctaHref} />
      <div className={`container ph-body${visual ? "" : " ph-body--solo"}`}>
        <div className="ph-copy" {...copyProps}>{children}</div>
        {visual && <div className="ph-visual">{visual}</div>}
      </div>
    </section>
  );
}
