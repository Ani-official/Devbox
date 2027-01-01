type Failure = "timeout" | "crash";

/**
 * Runs jobs in a worker, one at a time, skipping ahead to the newest one.
 * A job over the time limit is stopped by ending the worker, which is the only
 * way to interrupt a running regex. Workers post "ready" once loaded, so time
 * spent loading the script does not count against the first job.
 */
export function createLatestWorker<Request, Response>({
  create,
  timeoutMs,
  onResult,
  onFailure,
}: {
  create: () => Worker;
  timeoutMs: number;
  onResult: (response: Response, request: Request) => void;
  onFailure: (reason: Failure, request: Request) => void;
}) {
  let worker: Worker | null = null;
  let ready = false;
  let running: Request | null = null;
  let queued: Request | null = null;
  let timer: number | undefined;

  const stop = () => {
    window.clearTimeout(timer);
    worker?.terminate();
    worker = null;
    ready = false;
    running = null;
  };

  const fail = (reason: Failure) => {
    const failed = running ?? queued;
    if (!running) queued = null;
    stop();
    // A newer job makes the old failure irrelevant.
    if (queued) next();
    else if (failed) onFailure(reason, failed);
  };

  const next = () => {
    if (!queued || running) return;
    if (!worker) {
      worker = create();
      worker.onmessage = ({ data }: MessageEvent<Response | "ready">) => {
        if (data === "ready") {
          ready = true;
        } else if (running) {
          window.clearTimeout(timer);
          const request = running;
          running = null;
          onResult(data, request);
        }
        next();
      };
      worker.onerror = () => fail("crash");
    }
    if (!ready) return;
    running = queued;
    queued = null;
    timer = window.setTimeout(() => fail("timeout"), timeoutMs);
    worker.postMessage(running);
  };

  return {
    run(request: Request) {
      queued = request;
      next();
    },
    dispose() {
      queued = null;
      stop();
    },
  };
}
