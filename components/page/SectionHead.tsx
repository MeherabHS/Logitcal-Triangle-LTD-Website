import type { ReactNode } from "react";

/** The eyebrow + heading + optional lead that opens most sections. */
export default function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`}>
      <p className="eyebrow flex items-center gap-3 text-blue">
        <span className="diamond" /> {eyebrow}
      </p>
      <h2 id={id} className="mt-5 max-w-3xl text-[clamp(30px,4vw,48px)]">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{lead}</p>}
    </div>
  );
}
