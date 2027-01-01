import { Link } from "react-router-dom";
import GuideLayout from "../../components/GuideLayout";
import type { Faq } from "../../components/GuideLayout";
import DataTable from "../../components/DataTable";

const faqs: Faq[] = [
  {
    q: "Is every JSON file valid YAML?",
    a: "YAML 1.2 was designed that way, but parsers don't all follow it. PyYAML rejects JSON that is indented with tabs, and it reads the number 1e3 as text. Convert the file and check the result before you rely on it.",
  },
  {
    q: "Does converting JSON to YAML lose any data?",
    a: "The values survive if the converter quotes strings that look like something else, such as \"NO\" or \"1.10\". Going from YAML to JSON loses comments, and anchors are written out in full.",
  },
  {
    q: "Is YAML slower than JSON?",
    a: "To parse, yes. In our test with 1,000 records, js-yaml took roughly 10 times as long as the built-in JSON.parse. For a config file read once at startup, you won't notice.",
  },
  {
    q: "Can I add comments to JSON?",
    a: "Not in standard JSON. Some tools accept JSONC, which is JSON with comments, for their own files, such as tsconfig.json. Other parsers will reject it.",
  },
];

const c = (text: string) => <code>{text}</code>;

export default function JsonYamlGuide() {
  return (
    <GuideLayout
      title="JSON vs YAML: When to Use Each"
      description="One YAML file, two parsers, nine different answers. What that means for choosing between JSON and YAML, with size and speed measurements."
      canonicalPath="/guides/json-yaml"
      readingTime="5 min read"
      updated="January 2027"
      dateModified="2027-01-01"
      faqs={faqs}
      relatedTools={[
        { label: "JSON ⇄ YAML Converter", to: "/workspace/json-yaml-converter" },
        { label: "JSON Formatter", to: "/workspace/json-formatter" },
      ]}
      relatedGuides={[
        { label: "JSON formatting basics", to: "/guides/json-formatting" },
        { label: "cURL to fetch and axios", to: "/guides/curl-to-fetch" },
        { label: "YAML's Hidden Traps (deep dive)", to: "/guides/yaml-design-tradeoffs" },
      ]}
    >
      <p>
        Use JSON when programs write and read the data, and YAML when people edit the file by hand. That covers most
        cases. The catch is that YAML files don't mean the same thing to every program that reads them, and this page shows
        how far apart two popular parsers can be.
      </p>

      <h2>The same data, two syntaxes</h2>
      <p>Here is a small config in JSON:</p>
      <pre>
        <code>{`{
  "service": "api",
  "replicas": 3,
  "ports": [8080, 8443],
  "env": { "LOG_LEVEL": "info" }
}`}</code>
      </pre>
      <p>And the identical data in YAML:</p>
      <pre>
        <code>{`service: api
replicas: 3
ports:
  - 8080
  - 8443
env:
  LOG_LEVEL: info`}</code>
      </pre>
      <p>
        YAML drops the braces, brackets, and most quotes, using indentation to express nesting and dashes for
        list items.
      </p>

      <h2>Choosing the right one</h2>
      <ul>
        <li>
          <strong>Reach for JSON</strong> when programs are the reader and writer: REST request and response
          bodies, browser <code>localStorage</code>, message queues, and anywhere strictness prevents bugs.
        </li>
        <li>
          <strong>Reach for YAML</strong> when people maintain the file by hand: GitHub Actions and other CI
          pipelines, Docker Compose, Kubernetes manifests, and Ansible playbooks — places where comments and
          readability pay off.
        </li>
      </ul>

      <h2>One file, two parsers</h2>
      <p>
        We put eleven ordinary-looking values in a YAML file and loaded it with PyYAML 6.0.3, the usual choice in Python, and
        js-yaml 4.1, its JavaScript counterpart. Nine came out differently.
      </p>
      <DataTable
        head={["In the file", "PyYAML", "js-yaml"]}
        rows={[
          [c("country: NO"), c("False"), c('"NO"')],
          [c("enabled: yes"), c("True"), c('"yes"')],
          [c("python: 3.10"), c("3.1"), c("3.1")],
          [c("zip: 01234"), c("668"), c("1234")],
          [c("mode: 0755"), c("493"), c("755")],
          [c("octal: 0o755"), c('"0o755"'), c("493")],
          [c("start: 12:30"), c("750"), c('"12:30"')],
          [c("day: 2024-01-01"), "a date", "a date and time"],
          [c("big: 1e3"), c('"1e3"'), c("1000")],
          [c("commit: 1234e5"), c('"1234e5"'), c("123400000")],
          [c("hex: 0x1F"), c("31"), c("31")],
        ]}
      />
      <p>
        Neither parser is broken. PyYAML follows YAML 1.1 from 2005, and js-yaml mostly follows YAML 1.2 from 2009. The newer
        version dropped <code>yes</code> and <code>no</code> as booleans and changed how octal numbers are written.
      </p>
      <p>
        Look at <code>commit</code>. A short Git hash made only of digits and one <code>e</code> turns into 123 million in
        JavaScript. It works for months, until a hash happens to have that shape. And <code>3.10</code> becomes 3.1 in both,
        which is how a build ends up on the wrong Python version.
      </p>
      <blockquote>
        If a value is text, put quotes around it. Every row above gives the same answer in both parsers once the value is
        quoted.
      </blockquote>

      <h2>JSON isn't always valid YAML</h2>
      <p>
        You will often read that any JSON file is also a YAML file. YAML 1.2 aims for that, but PyYAML fails on two kinds of
        valid JSON:
      </p>
      <ul>
        <li>
          <strong>Tabs.</strong> JSON indented with tabs stops with a <code>ScannerError</code>.
        </li>
        <li>
          <strong>Exponents.</strong> <code>{'{"a":1e3}'}</code> loads without an error, but the number arrives as the text{" "}
          <code>"1e3"</code>.
        </li>
      </ul>

      <h2>Size and speed</h2>
      <p>
        We generated 1,000 service records, each with a name, an image, ports and two settings, and saved them three ways:
      </p>
      <DataTable
        head={["Format", "Size", "Gzipped"]}
        rows={[
          ["JSON, minified", "154 KB", "6.1 KB"],
          ["YAML", "164 KB", "6.3 KB"],
          ["JSON, indented", "236 KB", "6.3 KB"],
        ]}
      />
      <p>
        YAML is much smaller than indented JSON, but compression removes almost all of the difference, so size is rarely a
        reason to choose. Speed differs more. In Node.js, <code>JSON.parse</code> took about 1 ms and js-yaml between 10 and
        14 ms. That doesn't matter for a config file, but it does for an API that handles thousands of requests.
      </p>

      <h2>Converting safely</h2>
      <ol>
        <li>Find out which parser will read the file. Python tools often use PyYAML, so YAML 1.1 rules apply.</li>
        <li>Quote versions, country codes, postcodes, times, file modes and hashes.</li>
        <li>Convert, then convert back and compare. Anything that changed needs quotes.</li>
        <li>Keep the original if it has comments, because JSON can't carry them.</li>
      </ol>

      <h2>Try it</h2>
      <p>
        The <Link to="/workspace/json-yaml-converter">DevBox JSON ⇄ YAML Converter</Link> translates in both
        directions instantly, and the <Link to="/workspace/json-formatter">JSON Formatter</Link> helps you
        validate the JSON side before you convert. For the full picture on JSON itself, read the{" "}
        <Link to="/guides/json-formatting">JSON formatting guide</Link>.
      </p>
    </GuideLayout>
  );
}
