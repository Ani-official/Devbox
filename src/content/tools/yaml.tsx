import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

const c = (text: string) => <code>{text}</code>;

export const yamlContent: ToolContent = {
  body: (
    <>
      <h2>Using the converter</h2>
      <p>
        Pick a direction, paste your text and press <strong>Convert</strong>. Switching direction moves the last result
        into the input, which is a quick way to check that nothing was lost on the way.
      </p>

      <h2>Why some YAML values come out quoted</h2>
      <p>This JSON looks harmless:</p>
      <pre>
        <code>{`{"country":"NO","version":"1.10","port":8080,"on":"push"}`}</code>
      </pre>
      <p>The YAML has quotes in places you might not expect:</p>
      <pre>
        <code>{`country: 'NO'
version: '1.10'
port: 8080
'on': push`}</code>
      </pre>
      <p>
        They are there for a reason. Older YAML parsers, including PyYAML, read a bare <code>NO</code> or <code>on</code>{" "}
        as true or false, so Norway's country code turns into <code>false</code>. Without quotes, <code>1.10</code> is a
        number, and many programs then print it as 1.1. Leave the quotes in.
      </p>

      <h2>What YAML values turn into</h2>
      <p>Going the other way, this is exactly what the converter returns:</p>
      <DataTable
        head={["YAML", "JSON", "Note"]}
        rows={[
          [c("country: NO"), c(`"NO"`), "Follows YAML 1.2. Older parsers give false"],
          [c("v: 1.10"), c("1.10"), "A number, with its zero kept. Quote it to get text"],
          [c("zip: 01234"), c("1234"), "The leading zero is lost. Always quote postcodes"],
          [c("mode: 0755"), c("755"), "Older parsers read this as octal and give 493"],
          [c("mode: 0o755"), c("493"), "The YAML 1.2 way to write octal"],
          [c("day: 2024-01-01"), c(`"2024-01-01T00:00:00.000Z"`), "An unquoted date becomes a full timestamp"],
          [c("time: 12:30"), c(`"12:30"`), "Text. Some older parsers give 750"],
          [<>{c("x: ~")} or {c("x:")}</>, c("null"), "Empty means null, not an empty string"],
        ]}
      />

      <h2>What can't survive the trip to JSON</h2>
      <ul>
        <li>
          <strong>Comments.</strong> JSON has nowhere to put them, so they are dropped. Keep the original file if they
          matter.
        </li>
        <li>
          <strong>Anchors.</strong> A value shared with <code>&amp;name</code> and <code>*name</code> is written out in full
          each time.
        </li>
        <li>
          <strong>Several documents in one file.</strong> Kubernetes files often use <code>---</code> between resources.
          Convert them one at a time.
        </li>
      </ul>
      <p>
        Numbers do survive. An ID such as <code>12345678901234567890</code> keeps every digit in both directions, where
        converters that rely on JavaScript numbers would round it.
      </p>

      <h2>Common YAML errors</h2>
      <DataTable
        head={["Message", "What to look for"]}
        rows={[
          ["tab characters must not be used in indentation", "Replace tabs with spaces. YAML forbids tabs there."],
          ["bad indentation of a mapping entry", "Often a second colon on the line. Put quotes around the value."],
          ["duplicated mapping key", "The same key appears twice at one level."],
          ["expected a single document in the stream", "The file contains ---. Convert each part separately."],
        ]}
      />
      <p>
        For how YAML ended up with these rules, see <Link to="/guides/yaml-design-tradeoffs">YAML's design tradeoffs</Link>.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Can I use the result in Docker Compose or Kubernetes?",
      a: "Yes, as long as the data has the fields they expect. This page checks the syntax, not the structure, so run docker compose config or kubectl apply --dry-run=client before you rely on it.",
    },
    {
      q: "Isn't JSON already valid YAML?",
      a: "Usually, but not in every parser. PyYAML rejects JSON that is indented with tabs and reads 1e3 as text. The JSON vs YAML guide has the details.",
    },
    {
      q: "Why does my text start with a | sign?",
      a: "It marks text with line breaks, so each line is shown on its own line. |- means there is no line break at the end.",
    },
    {
      q: "Is my configuration uploaded?",
      a: "No, it is converted in your browser. It is saved in this browser's local storage and included in any link you copy, so take out passwords first.",
    },
  ],
  tools: [
    { label: "JSON Formatter", to: "/workspace/json-formatter" },
    { label: "Base64 Encoder / Decoder", to: "/workspace/base64-tool" },
  ],
  guides: [
    { label: "JSON or YAML: which to use", to: "/guides/json-yaml" },
    { label: "YAML's design tradeoffs", to: "/guides/yaml-design-tradeoffs" },
  ],
};
