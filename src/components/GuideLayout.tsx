import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "@/lib/helmet";
import { ChevronRight } from "lucide-react";
import AdSlot from "./AdSlot";
import PageMeta from "./PageMeta";
import FaqList from "./FaqList";
import type { Faq } from "./FaqList";

export type { Faq };
type RelLink = { label: string; to: string };

type GuideLayoutProps = {
  title: string;
  description: string;
  canonicalPath: string;
  updated?: string;
  readingTime?: string;
  children: ReactNode;
  faqs?: Faq[];
  relatedTools?: RelLink[];
  relatedGuides?: RelLink[];
};

const SITE = "https://devbox-gamma.vercel.app";

export default function GuideLayout({
  title,
  description,
  canonicalPath,
  updated = "July 2026",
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
    dateModified: "2026-07-01",
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-[45.2em]">
      <PageMeta title={`${title} | DevBox`} description={description} canonicalPath={canonicalPath} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        {faqSchema ? <script type="application/ld+json">{JSON.stringify(faqSchema)}</script> : null}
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

      {faqs.length > 0 && (
        <section className="mt-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 text-[1.375rem] font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <FaqList items={faqs} />
        </section>
      )}

      {(relatedTools.length > 0 || relatedGuides.length > 0) && (
        <section className="mt-14 grid gap-8 sm:grid-cols-2">
          {relatedTools.length > 0 && <RelatedLinks title="Try the tools" links={relatedTools} />}
          {relatedGuides.length > 0 && <RelatedLinks title="Related guides" links={relatedGuides} />}
        </section>
      )}
    </article>
  );
}

function RelatedLinks({ title, links }: { title: string; links: RelLink[] }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex items-center py-1.5 text-[0.9375rem] text-brand underline-offset-4 hover:underline pointer-coarse:min-h-11"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
