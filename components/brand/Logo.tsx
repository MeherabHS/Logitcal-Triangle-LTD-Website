import { MARK_BLUE, MARK_PARTS, MARK_YELLOW } from "./Mark";

/**
 * The full Logical Triangle logo as SVG: the traced mark above the wordmark, laid out like company_logo.png
 * (same 4x coordinate space). The wordmark is live text squeezed to fixed widths with textLength, so it keeps
 * the logo's proportions whichever font loads. Text and rule use currentColor: ink on light, white on navy.
 * Pass title="" when a labelled link already names it.
 */
export default function Logo({ className, title = "Logical Triangle Ltd" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 1010 800" className={className} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <polygon points={MARK_PARTS.leftSquare} fill={MARK_YELLOW} />
      <polygon points={MARK_PARTS.chevron} fill={MARK_BLUE} />
      <polygon points={MARK_PARTS.rightSquare} fill={MARK_YELLOW} />
      <g fill="currentColor" style={{ fontFamily: "var(--font-heading), system-ui, sans-serif" }}>
        <text x="6" y="696" fontSize="96" textLength="998" lengthAdjust="spacingAndGlyphs">
          <tspan fontWeight="700">LOGICAL</tspan>
          <tspan fontWeight="400"> TRIANGLE LTD</tspan>
        </text>
        <rect x="6" y="736" width="430" height="9" />
        <text x="460" y="770" fontSize="66" textLength="544" lengthAdjust="spacingAndGlyphs">
          Trusted IT Solutions
        </text>
      </g>
    </svg>
  );
}
