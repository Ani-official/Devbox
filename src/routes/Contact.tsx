import PageMeta from "../components/PageMeta";

export default function Contact() {
  return (
    <div className="prose-doc mx-auto">
      <PageMeta
        title="Contact DevBox"
        description="Contact DevBox for feedback, corrections, partnerships, or technical issues."
        canonicalPath="/contact"
      />

      <h1>Contact</h1>
      <p>
        We welcome feedback, bug reports, content corrections, and ideas for new tools or guides.
      </p>

      <div className="mt-6 rounded-lg border bg-card px-6 py-2">
        <p><strong>Email</strong></p>
        <a href="mailto:service.devbox@gmail.com">
          service.devbox@gmail.com
        </a>
        <p>
          Typical topics: bug reports, new tool ideas, guide requests, and partnership inquiries.
        </p>
      </div>
    </div>
  );
}
