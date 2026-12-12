/**
 * Big status digits that fill with water: the digits are a clip path; inside, two wave layers drift sideways
 * while the water rises from empty to `level`, then bobs. CSS only (.lt-wf-* in globals.css); reduced motion
 * shows still water at the same level. public/50x.html carries a static copy for nginx's 5xx page.
 */

// One wave every 160 units across 1280 (twice the 640-wide view), so sliding it 640 left loops seamlessly
const WAVE = `M0 14 Q40 0 80 14 ${Array.from({ length: 15 }, (_, i) => `T${(i + 2) * 80} 14`).join(" ")} V320 H0 Z`;

export default function WaterFill({ text, level = 0.6, label }: { text: string; level?: number; label: string }) {
  const clip = `lt-wf-clip-${text}`;
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 240" className="block h-auto w-full max-w-[640px]">
      <defs>
        <clipPath id={clip}>
          <text
            x="320"
            y="214"
            textAnchor="middle"
            fontSize="250"
            fontWeight="700"
            letterSpacing="-10"
            style={{ fontFamily: "var(--font-heading), system-ui, sans-serif" }}
          >
            {text}
          </text>
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {/* Empty glass: a tint strong enough to read the digits above the water */}
        <rect width="640" height="240" fill="#DCE8F6" />
        <g className="lt-wf-water" style={{ ["--wf-y" as string]: `${Math.round(240 * (1 - level))}px` }}>
          <path className="lt-wf-wave lt-wf-wave-back" d={WAVE} fill="#7FB2E5" transform="translate(0 -6)" />
          <path className="lt-wf-wave" d={WAVE} fill="#0056B3" />
        </g>
      </g>
    </svg>
  );
}
