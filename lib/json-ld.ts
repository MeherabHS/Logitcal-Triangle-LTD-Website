// A backslash followed by u003c: the JSON escape for "<". Built from two parts so no editor or shell
// can collapse it into a literal "<".
const ESCAPED_LT = "\\" + "u003c";

/**
 * JSON for a <script type="application/ld+json"> block. JSON.stringify leaves "<" alone, so a value containing
 * "</script>" could close the tag and inject markup; escaping every "<" keeps it inert and still valid JSON.
 */
export function jsonLd(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, ESCAPED_LT) };
}
