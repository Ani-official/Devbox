import { Link } from "react-router-dom";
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
      <p>Found a wrong result, a mistake in a guide, or a tool that should exist? Send an email.</p>

      <div className="my-6 rounded-lg border bg-card px-6 py-2">
        <p>
          <strong>Email</strong>
          <br />
          <a href="mailto:service.devbox@gmail.com">service.devbox@gmail.com</a>
        </p>
      </div>

      <h2>Reporting a problem with a tool</h2>
      <p>A report is quickest to act on when it includes:</p>
      <ul>
        <li>the tool you used, and the input that caused the problem</li>
        <li>what you expected and what you got</li>
        <li>your browser and device, such as Chrome on Android</li>
      </ul>
      <p>
        Please replace real passwords, API keys, tokens and personal data with made-up values first. Tools don't send us your
        input, so we can't look it up and can only see what you put in the email.
      </p>

      <h2>Correcting a guide</h2>
      <p>
        Send the page address and the sentence that is wrong, with a source if you have one. The{" "}
        <Link to="/editorial-policy">editorial policy</Link> explains how pages are kept up to date.
      </p>

      <h2>Privacy and ads</h2>
      <p>
        The <Link to="/privacy-policy">privacy policy</Link> covers cookies, ads and what your browser stores. You can change
        your cookie choice at any time with “Cookie preferences” in the footer.
      </p>
    </div>
  );
}
