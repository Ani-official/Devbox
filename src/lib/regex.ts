export type MatchRange = { start: number; end: number };

/** Runs the pattern and returns match positions, or the engine's error message. */
export function findMatches(pattern: string, flags: string, text: string) {
  const ranges: MatchRange[] = [];
  if (!pattern) return { ranges, count: 0, error: null };
  try {
    const regex = new RegExp(pattern, flags);
    const first = regex.global ? null : regex.exec(text);
    const matches = regex.global ? [...text.matchAll(regex)] : first ? [first] : [];
    for (const match of matches) {
      if (match[0]) ranges.push({ start: match.index, end: match.index + match[0].length });
    }
    // Zero-width matches (^, \b) count, but there is nothing to highlight.
    return { ranges, count: matches.length, error: null };
  } catch (error: unknown) {
    // Drop the "Invalid regular expression: /.../:" prefix, which repeats the whole pattern.
    const message = error instanceof Error ? error.message : "Invalid pattern";
    return { ranges, count: 0, error: message.replace(/^Invalid regular expression: [\s\S]*: /, "") };
  }
}
