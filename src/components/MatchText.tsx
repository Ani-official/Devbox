import type { ReactNode } from "react";
import type { MatchRange } from "@/lib/regex";

/** Renders text with matches marked. Plain React text, so input is never parsed as HTML. */
export default function MatchText({ text, ranges }: { text: string; ranges: MatchRange[] }) {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const { start, end } of ranges) {
    parts.push(text.slice(cursor, start));
    parts.push(
      <mark key={start} className="rounded-sm bg-highlight text-highlight-foreground">
        {text.slice(start, end)}
      </mark>
    );
    cursor = end;
  }
  parts.push(text.slice(cursor));
  return <>{parts}</>;
}
