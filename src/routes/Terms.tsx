import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

export default function Terms() {
  return (
    <div className="prose-doc mx-auto">
      <PageMeta
        title="Terms of Use | DevBox"
        description="Read the terms of use for DevBox, including acceptable use, content accuracy, and service limitations."
        canonicalPath="/terms"
      />

      <h1>Terms of Use</h1>
      <p>Effective date: June 24, 2026</p>
      <p>
        These terms govern your use of DevBox. By using the site, you agree to use the tools responsibly and understand that the service is provided
        on an as-is basis for informational and productivity purposes.
      </p>

      <h2>Acceptable Use</h2>
      <ul>
        <li>Do not use the site to upload malware, abuse the service, or attempt to disrupt operation.</li>
        <li>Do not try to automate invalid traffic, ad abuse, or deceptive activity against the site or its ads.</li>
        <li>Use the tools for lawful development, debugging, and educational work.</li>
      </ul>

      <h2>Service Limitations</h2>
      <p>
        DevBox is a free tool site. We may change features, remove tools, or update the site without notice.
        We do not guarantee uninterrupted availability, error-free output, or suitability for production-critical workflows.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        The DevBox brand, layout, and original written content are owned by DevBox unless otherwise noted.
        Third-party libraries and assets remain the property of their respective owners.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through{" "}
        <Link to="/contact">
          the contact page
        </Link>
        .
      </p>
    </div>
  );
}
