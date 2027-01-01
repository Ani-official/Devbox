import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";

export default function About() {
  return (
    <div className="prose-doc mx-auto">
      <PageMeta
        title="About DevBox | Browser-Based Developer Tools"
        description="Learn what DevBox is, how the tools work, and why the site exists as a privacy-first developer utility hub."
        canonicalPath="/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About DevBox",
          url: "https://devbox-gamma.vercel.app/about",
        }}
      />

      <h1>About DevBox</h1>
      <p>
        DevBox is a browser-based developer toolbox built for everyday tasks that should be quick, private, and easy to understand.
        We focus on utilities that solve real problems: formatting JSON, inspecting JWTs, testing regex patterns, converting cURL requests,
        and cleaning up SVGs before shipping them into production.
      </p>
      <p>
        The site is intentionally narrow in scope. That focus lets us document each tool properly, add practical examples,
        and keep every page fast, clean, and genuinely useful.
      </p>

      <h2>How the tools work</h2>
      <p>
        Everything you type is processed by code running in your own browser. There is no account and no DevBox server that
        receives your input. You can check this yourself: open your browser's developer tools, switch to the Network tab and
        use any tool. Your text won't appear in a request.
      </p>
      <p>Three things are worth knowing:</p>
      <ul>
        <li>Your last input is saved in your browser's local storage, so it is still there when you come back.</li>
        <li>Links made with Copy link contain your input. It isn't sent to us, but anyone with the link can read it.</li>
        <li>
          The code editor is loaded from a public library host (unpkg), and ads and cookies are described in the{" "}
          <Link to="/privacy-policy">privacy policy</Link>.
        </li>
      </ul>

      <h2>Our Tools</h2>
      <ul>
        <li>
          <Link to="/workspace/json-formatter">
            JSON Formatter & Validator
          </Link>{" "}
          - Format, beautify, validate, and share JSON data.
        </li>
        <li>
          <Link to="/workspace/jwt-decoder">
            JWT Decoder
          </Link>{" "}
          - Inspect token headers, payloads, and signatures.
        </li>
        <li>
          <Link to="/workspace/regex-tester">
            Regex Tester
          </Link>{" "}
          - Debug patterns with live highlighting and sharing.
        </li>
        <li>
          <Link to="/workspace/curl-converter">
            cURL Converter
          </Link>{" "}
          - Convert request examples into fetch or Axios code.
        </li>
        <li>
          <Link to="/workspace/base64-tool">
            Base64 Encoder / Decoder
          </Link>{" "}
          - Encode or decode Base64 strings quickly.
        </li>
        <li>
          <Link to="/workspace/color-converter">
            Color Converter
          </Link>{" "}
          - Convert between HEX, RGB, and HSL.
        </li>
        <li>
          <Link to="/workspace/svg-optimizer">
            SVG Optimizer
          </Link>{" "}
          - Reduce file size while preserving visual fidelity.
        </li>
        <li>
          <Link to="/workspace/json-yaml-converter">
            JSON ⇄ YAML Converter
          </Link>{" "}
          - Convert config formats with examples and guidance.
        </li>
      </ul>

      <h2>What we care about</h2>
      <ul>
        <li>
          <strong>Results you can trust.</strong> The JSON tools keep long numbers exact and the Base64 tools handle accents
          and emoji, two places where quick converters often go wrong.
        </li>
        <li>
          <strong>Saying what doesn't work.</strong> Each tool page lists its limits. The cURL converter, for example, names
          the options it leaves out.
        </li>
        <li>
          <strong>Examples that were run.</strong> The outputs, error messages and timings on the tool pages come from
          running the tools, not from memory.
        </li>
      </ul>

      <h2>Contact</h2>
      <p>
        Questions, corrections, or feature suggestions are welcome at{" "}
        <Link to="/contact">
          the contact page
        </Link>
        .
      </p>
    </div>
  );
}
