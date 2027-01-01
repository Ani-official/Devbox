import type { ReactNode } from "react";
import type { Faq } from "../../components/FaqList";
import type { RelatedLink } from "../../components/RelatedLinks";

/** What a tool page says below the tool. Outputs and error messages quoted here come from running the tool. */
export type ToolContent = { body: ReactNode; faqs: Faq[]; tools: RelatedLink[]; guides: RelatedLink[] };
