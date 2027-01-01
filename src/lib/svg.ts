import { useEffect, useRef, useState } from "react";
import { createLatestWorker } from "./latestWorker";

export type SvgResult = { svg: string; error: string | null };

const FAILURES = {
  timeout: "Stopped: this SVG is too large to optimize here",
  crash: "Couldn't load the optimizer. Check your connection and reload the page",
};

/** Optimizes in a worker, which also keeps SVGO out of the main bundle until it is needed. */
export function useOptimizedSvg(source: string) {
  const [result, setResult] = useState<SvgResult & { source: string }>({ svg: "", error: null, source: "" });
  const runner = useRef<ReturnType<typeof createLatestWorker<string, SvgResult>> | null>(null);
  const input = source.trim();

  useEffect(() => {
    runner.current = createLatestWorker<string, SvgResult>({
      create: () => new Worker(new URL("./svg.worker.ts", import.meta.url), { type: "module" }),
      timeoutMs: 20_000,
      onResult: (response, request) => setResult({ ...response, source: request }),
      onFailure: (reason, request) => setResult({ svg: "", error: FAILURES[reason], source: request }),
    });
    return () => runner.current?.dispose();
  }, []);

  useEffect(() => {
    if (input) runner.current?.run(input);
  }, [input]);

  if (!input) return { svg: "", error: null, pending: false };
  return { svg: result.svg, error: result.error, pending: result.source !== input };
}
