export type MatchRange = { start: number; end: number };
export type RegexRequest = { pattern: string; flags: string; text: string };
export type RegexResult = { ranges: MatchRange[]; count: number; error: string | null };

/** Drawing far more highlights than this would itself lock up the page. */
export const MAX_HIGHLIGHTS = 5000;

/** Runs the pattern and returns match positions, or the engine's error message. */
export function findMatches({ pattern, flags, text }: RegexRequest): RegexResult {
  const ranges: MatchRange[] = [];
  if (!pattern) return { ranges, count: 0, error: null };
  try {
    const regex = new RegExp(pattern, flags);
    const first = regex.global ? null : regex.exec(text);
    const matches = regex.global ? text.matchAll(regex) : first ? [first] : [];
    let count = 0;
    for (const match of matches) {
      count += 1;
      // Zero-width matches (^, \b) count, but there is nothing to highlight.
      if (match[0] && ranges.length < MAX_HIGHLIGHTS) {
        ranges.push({ start: match.index, end: match.index + match[0].length });
      }
    }
    return { ranges, count, error: null };
  } catch (error: unknown) {
    // Drop the "Invalid regular expression: /.../:" prefix, which repeats the whole pattern.
    const message = error instanceof Error ? error.message : "Invalid pattern";
    return { ranges, count: 0, error: message.replace(/^Invalid regular expression: [\s\S]*: /, "") };
  }
}
