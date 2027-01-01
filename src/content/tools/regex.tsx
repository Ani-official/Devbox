import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

const c = (text: string) => <code>{text}</code>;

export const regexContent: ToolContent = {
  body: (
    <>
      <h2>Getting started</h2>
      <p>
        Type the pattern without the surrounding slashes, put flags such as <code>gi</code> in their own box, and matches
        are highlighted as you type. Patterns use JavaScript syntax and run in your browser's own engine, so a result here
        is the result your front-end code will get.
      </p>

      <h2>One change, different result</h2>
      <p>Most regex surprises come from a single character or flag. Paste any of these into the tester to see it.</p>
      <DataTable
        head={["Pattern", "Flags", "Text", "Matches"]}
        rows={[
          [c("<.+>"), c("g"), c("<b>one</b>"), "The whole text, because + takes as much as it can"],
          [c("<.+?>"), c("g"), c("<b>one</b>"), <>{c("<b>")} and {c("</b>")} separately</>],
          [c("colou?r"), c("g"), c("color Color"), <>{c("color")} only</>],
          [c("colou?r"), c("gi"), c("color Color"), "Both"],
          [c("^.$"), "none", c("🦊"), "Nothing: without u, an emoji counts as two characters"],
          [c("^.$"), c("u"), c("🦊"), "The emoji"],
          [c("\\p{L}+"), c("g"), c("é"), "Nothing: \\p needs the u flag, and no error is shown"],
        ]}
      />

      <h2>Flags</h2>
      <ul>
        <li><code>g</code> finds every match. Without it you get only the first.</li>
        <li><code>i</code> ignores upper and lower case.</li>
        <li><code>m</code> lets <code>^</code> and <code>$</code> match at each line, not just the ends of the text.</li>
        <li><code>s</code> lets <code>.</code> match line breaks.</li>
        <li><code>u</code> treats emoji and other long characters as one, and turns on <code>{"\\p{…}"}</code>.</li>
        <li><code>y</code> matches only at the exact start position.</li>
      </ul>

      <h2>Patterns to start from</h2>
      <p>Each one comes with its weak spot, because no short pattern covers every case.</p>
      <ul>
        <li>
          <strong>Email:</strong> <code>{"[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}"}</code>. Good for finding
          addresses in text. To confirm one is real, send it a message.
        </li>
        <li>
          <strong>IPv4:</strong> <code>{"\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)(?:\\.|\\b)){4}\\b"}</code>. The shorter{" "}
          <code>{"(\\d{1,3}\\.){3}\\d{1,3}"}</code> that gets copied around also accepts 999.999.1.1.
        </li>
        <li>
          <strong>Date:</strong> <code>{"\\b\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])\\b"}</code>. It rejects month
          13 but accepts 2026-02-31, so check the result with a date library.
        </li>
        <li>
          <strong>HEX color:</strong> <code>{"#(?:[a-f0-9]{6}|[a-f0-9]{3})\\b"}</code> with <code>gi</code>.
        </li>
        <li>
          <strong>Repeated word:</strong> <code>{"\\b(\\w+) \\1\\b"}</code>. Finds “the the” in a draft.
        </li>
      </ul>

      <h2>Why some patterns never finish</h2>
      <p>
        A repeat inside a repeat, such as <code>(a+)+$</code>, makes the engine try every way of splitting the text before
        it gives up. We timed that pattern against a run of the letter a followed by an exclamation mark, in the same engine
        Chrome uses:
      </p>
      <DataTable
        head={["Letters", "(a+)+$", "a+$"]}
        rows={[
          ["24", "230 ms", "under 0.1 ms"],
          ["26", "936 ms", "under 0.1 ms"],
          ["28", "3,821 ms", "under 0.1 ms"],
        ]}
      />
      <p>
        Every two extra letters take about four times as long. On a server, one crafted input can tie up a whole process,
        which is known as ReDoS. This page stops any pattern after one second so your tab stays usable. If you see that
        message, remove the nested repeat. The{" "}
        <Link to="/guides/regex-engine-internals">guide to regex engines</Link> explains what happens inside.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Why does my Python or PCRE pattern show “Invalid group”?",
      a: "JavaScript doesn't support everything other engines do. Inline flags such as (?i) at the start of a pattern are the usual cause. Remove them and put i in the Flags box. Python's (?P<name>…) becomes (?<name>…).",
    },
    {
      q: "Why are there fewer highlights than matches?",
      a: "Some matches have no characters, such as ^ or \\b. They are counted, but there is nothing to color. Above 5,000 matches only the first 5,000 are highlighted, to keep the page responsive.",
    },
    {
      q: "Do I need to escape the forward slash?",
      a: "Not here, and not when you use new RegExp(\"…\"). You do in a regex literal, where / ends the pattern.",
    },
    {
      q: "Why does a pattern that works here fail in my code?",
      a: "It is often a string escape. Inside quotes, \\d turns into plain d, so new RegExp(\"\\\\d+\") needs two backslashes. Regex literals such as /\\d+/ don't.",
    },
  ],
  tools: [
    { label: "JSON Formatter", to: "/workspace/json-formatter" },
    { label: "cURL Converter", to: "/workspace/curl-converter" },
    { label: "JWT Decoder", to: "/workspace/jwt-decoder" },
  ],
  guides: [
    { label: "Testing regular expressions", to: "/guides/regex-testing" },
    { label: "How regex engines work", to: "/guides/regex-engine-internals" },
  ],
};
