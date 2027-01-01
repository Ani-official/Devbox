import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CLIENT = "ca-pub-9814892451020152";

// Ad unit ids from the AdSense dashboard (Ads > By ad unit > Display ads).
const UNITS = {
  tool: import.meta.env.VITE_ADSENSE_SLOT_TOOL as string | undefined,
  guide: import.meta.env.VITE_ADSENSE_SLOT_GUIDE as string | undefined,
};

// Real ad sizes that fit each column. The space is taken from the first paint and
// kept even if no ad arrives, so nothing below it ever moves.
const SIZES = {
  tool: "h-[250px] w-[300px] xl:h-[90px] xl:w-[728px]",
  guide: "h-[250px] w-[300px]",
};

/** An ad in a fixed-size space. Renders nothing until its ad unit id is set. */
export default function AdSlot({ placement, className }: { placement: keyof typeof UNITS; className?: string }) {
  const unit = UNITS[placement];
  const ad = useRef<HTMLModElement>(null);

  useEffect(() => {
    // AdSense marks units it has handled; asking twice for one is an error.
    if (!ad.current || ad.current.dataset.adsbygoogleStatus || ad.current.dataset.requested) return;
    ad.current.dataset.requested = "true";
    const host = window as unknown as { adsbygoogle?: unknown[] };
    (host.adsbygoogle ??= []).push({});
  }, []);

  if (!unit) return null;
  return (
    <aside aria-label="Advertisement" className={cn("flex flex-col items-center gap-2", className)}>
      <p className="text-xs text-muted-foreground">Advertisement</p>
      <ins
        ref={ad}
        className={cn("adsbygoogle block max-w-full rounded-md bg-muted", SIZES[placement])}
        data-ad-client={CLIENT}
        data-ad-slot={unit}
      />
    </aside>
  );
}
