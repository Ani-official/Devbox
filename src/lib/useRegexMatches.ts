import { useEffect, useRef, useState } from "react";
import { createLatestWorker } from "./latestWorker";
import { findMatches } from "./regex";
import type { RegexRequest, RegexResult } from "./regex";
import RegexWorker from "./regex.worker?worker&inline";

const TIMEOUT_MS = 1000;
const FAILURES = {
  timeout: "Stopped: this pattern takes too long on this text. Nested repeats such as (a+)+ are the usual cause.",
  crash: "Couldn't run this pattern. Reload the page and try again.",
};

/**
 * Matches off the main thread, so a runaway pattern can never freeze the page.
 * The result carries the text it belongs to, because it can trail the input.
 */
export function useRegexMatches(pattern: string, flags: string, text: string) {
  // Runs directly once, so prerendered pages include the result. Callers start
  // from built-in values here, never from saved or shared ones.
  const [result, setResult] = useState<RegexResult & { text: string }>(() => ({
    ...findMatches({ pattern, flags, text }),
    text,
  }));
  const runner = useRef<ReturnType<typeof createLatestWorker<RegexRequest, RegexResult>> | null>(null);

  useEffect(() => {
    runner.current = createLatestWorker<RegexRequest, RegexResult>({
      create: () => new RegexWorker(),
      timeoutMs: TIMEOUT_MS,
      onResult: (response, request) => setResult({ ...response, text: request.text }),
      onFailure: (reason, request) =>
        setResult({ ranges: [], count: 0, error: FAILURES[reason], text: request.text }),
    });
    return () => runner.current?.dispose();
  }, []);

  useEffect(() => runner.current?.run({ pattern, flags, text }), [pattern, flags, text]);

  return result;
}
