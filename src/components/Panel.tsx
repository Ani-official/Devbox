import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Framed work surface with a title bar. Every tool input and output uses it. */
export default function Panel({
  title,
  actions,
  footer,
  className,
  children,
}: {
  title: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("min-w-0 overflow-hidden rounded-lg border bg-card", className)}>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 border-b py-1 pr-1.5 pl-4">
        <div className="min-w-0 text-[0.8125rem] font-medium">{title}</div>
        {actions && <div className="flex max-w-full flex-wrap items-center gap-1">{actions}</div>}
      </div>
      {children}
      {footer && <div className="border-t px-4 py-2.5 text-[0.8125rem] text-muted-foreground">{footer}</div>}
    </section>
  );
}
