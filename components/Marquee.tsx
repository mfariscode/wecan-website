type Props = {
  children: React.ReactNode;
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
  className?: string;
};

/**
 * Endless horizontal slide. The items render twice so the track can move by
 * exactly half its width and loop without a jump; the copy is hidden from
 * assistive tech and keyboard focus. Pauses on hover and focus.
 */
export default function Marquee({ children, reverse = false, speed = "normal", className = "" }: Props) {
  return (
    <div className={`marquee ${className}`}>
      <div className={`marquee-track marquee-${speed}${reverse ? " marquee-rev" : ""}`}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
