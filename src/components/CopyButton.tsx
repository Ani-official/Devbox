import { Check, Copy, Link2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/lib/useCopy";

/** Icon-only copy button. `label` names what is being copied. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, copy] = useCopy();
  const text = status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : `Copy ${label}`;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={() => copy(value)}
      disabled={!value}
      aria-label={text}
      title={text}
    >
      {status === "copied" ? (
        <Check className="text-success" />
      ) : status === "failed" ? (
        <X className="text-destructive" />
      ) : (
        <Copy />
      )}
      <span className="sr-only" aria-live="polite">
        {status === "idle" ? "" : text}
      </span>
    </Button>
  );
}

/** Copies a shareable link and confirms in place. */
export function ShareButton({ getUrl }: { getUrl: () => string }) {
  const [status, copy] = useCopy();

  return (
    <Button type="button" variant="outline" className="min-w-32" onClick={() => copy(getUrl())}>
      {status === "copied" ? <Check className="text-success" /> : status === "failed" ? <X /> : <Link2 />}
      <span aria-live="polite">
        {status === "copied" ? "Link copied" : status === "failed" ? "Copy failed" : "Copy link"}
      </span>
    </Button>
  );
}
