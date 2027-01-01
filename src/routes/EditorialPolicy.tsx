import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

export default function EditorialPolicy() {
  return (
    <div className="prose-doc mx-auto">
      <PageMeta
        title="Editorial Policy | DevBox"
        description="Learn how DevBox creates, reviews, and maintains its tool pages and guides."
        canonicalPath="/editorial-policy"
      />

      <h1>Editorial Policy</h1>
      <p>
        DevBox publishes practical developer content that is intended to be accurate, useful, and easy to verify.
        Every page is written to help a real user complete a specific task, with examples they can follow directly.
      </p>

      <h2>How Content Is Created</h2>
      <ul>
        <li>Tool pages start with a real user workflow, not a keyword list.</li>
        <li>Guides include examples, context, and practical troubleshooting tips.</li>
        <li>Content is reviewed for clarity, accuracy, and usefulness before publishing.</li>
      </ul>

      <h2>How Content Is Updated</h2>
      <p>
        When a tool changes, the corresponding page, metadata, and internal links should be updated together.
        We also revise content that becomes outdated or no longer reflects current browser behavior or developer expectations.
      </p>

      <h2>Corrections</h2>
      <p>
        If you spot an error, please send a correction request through{" "}
        <Link to="/contact">
          the contact page
        </Link>
        .
      </p>
    </div>
  );
}
