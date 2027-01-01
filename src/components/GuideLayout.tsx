import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "@/lib/helmet";
import { ChevronRight } from "lucide-react";
import AdSlot from "./AdSlot";
import PageMeta from "./PageMeta";
import FaqSection from "./FaqSection";
import RelatedLinks from "./RelatedLinks";
import type { RelatedLink } from "./RelatedLinks";
import type { Faq } from "./FaqList";

export type { Faq };

type GuideLayoutProps = {
  title: string;
  description: string;
  canonicalPath: string;
  updated?: string;
  /** ISO date for search engines. Change it together with `updated`. */
  dateModified?: string;
  readingTime?: string;
  children: ReactNode;
  faqs?: Faq[];
  relatedTools?: RelatedLink[];
  relatedGuides?: RelatedLink[];
};

const SITE = "https://devbox-gamma.vercel.app";

export default function GuideLayout({
  title,
  description,
  canonicalPath,
  updated = "July 2026",
  dateModified = "2026-07-01",
  readingTime,
  children,
  faqs = [],
  relatedTools = [],
  relatedGuides = [],
}: GuideLayoutProps) {
  const url = `${SITE}${canonicalPath}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url,
    author: { "@type": "Organization", name: "DevBox" },
    publisher: {
      "@type": "Organization",
      name: "DevBox",
      url: SITE,
    },
    dateModified,
  };

  return (
    <article className="mx-auto max-w-[45.2em]">
      <PageMeta
        title={`${title} | DevBox`}
        description={description}
        canonicalPath={canonicalPath}
        image={canonicalPath.replace("/guides/", "/previews/") + ".png"}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-3.5" />
          </li>
          <li>
            <Link to="/guides" className="transition-colors hover:text-foreground">
              Guides
            </Link>
          </li>
          <li className="sr-only" aria-current="page">
            {title}
          </li>
        </ol>
      </nav>

      <header className="mb-10 border-b pb-8">
        <h1 className="text-3xl leading-[1.15] font-semibold tracking-[-0.025em] md:text-4xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
        <p className="mt-5 text-sm text-muted-foreground">
          Updated {updated}
          {readingTime ? ` · ${readingTime}` : ""}
        </p>
      </header>

      {/* Body: typography comes from `prose-doc` in index.css. */}
      <div className="prose-doc">{children}</div>

      <AdSlot placement="guide" className="mt-14" />

      <FaqSection faqs={faqs} />

      <RelatedLinks tools={relatedTools} guides={relatedGuides} />
    </article>
  );
}
