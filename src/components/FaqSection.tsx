import { Helmet } from "@/lib/helmet";
import FaqList from "./FaqList";
import type { Faq } from "./FaqList";

/** Questions and answers, with the matching structured data for search engines. */
export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section className="mt-14" aria-labelledby="faq-heading">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <h2 id="faq-heading" className="mb-4 text-[1.375rem] font-semibold tracking-tight">
        Frequently asked questions
      </h2>
      <FaqList items={faqs} />
    </section>
  );
}
