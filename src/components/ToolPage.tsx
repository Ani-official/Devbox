import type { ReactNode } from "react";
import type { ToolContent } from "../content/tools/types";
import AdSlot from "./AdSlot";
import FaqSection from "./FaqSection";
import RelatedLinks from "./RelatedLinks";

/** Shared skeleton for every tool: heading and actions, work area, then docs. */
export default function ToolPage({
  title,
  description,
  actions,
  content,
  children,
}: {
  title: string;
  description: ReactNode;
  actions?: ReactNode;
  content: ToolContent;
  children: ReactNode;
}) {
  return (
    <>
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1.5 max-w-[38.8em] text-[0.9375rem] text-muted-foreground">{description}</p>
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </header>
      {children}
      <AdSlot placement="tool" className="mt-14" />
      <div className="mt-14 max-w-[45.2em] border-t pt-10">
        <div className="prose-doc">{content.body}</div>
        <FaqSection faqs={content.faqs} />
        <RelatedLinks tools={content.tools} guides={content.guides} />
      </div>
    </>
  );
}
