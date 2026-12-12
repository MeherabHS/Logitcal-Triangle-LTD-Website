/**
 * The Logical Triangle mark (two yellow squares and the blue chevron), traced from company_logo.png
 * at 4x so it stays sharp at any size. Colours are the logo's own, sampled from the PNG.
 */
export const MARK_VIEWBOX = "160 30 720 545";
export const MARK_BLUE = "#1376BC";
export const MARK_YELLOW = "#FCD93A";

export const MARK_PARTS = {
  leftSquare: "290,192 410,300 290,412 175,300",
  chevron: "448,45 722,302 448,560 345,460 505,302 345,148",
  rightSquare: "748,340 868,448 748,560 632,448",
};

export default function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <polygon points={MARK_PARTS.leftSquare} fill={MARK_YELLOW} />
      <polygon points={MARK_PARTS.chevron} fill={MARK_BLUE} />
      <polygon points={MARK_PARTS.rightSquare} fill={MARK_YELLOW} />
    </svg>
  );
}
