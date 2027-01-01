import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

export const jsonContent: ToolContent = {
  body: (
    <>
      <h2>Format, check, share</h2>
      <p>
        Paste JSON into the editor and it is checked as you type. <strong>Format JSON</strong> then indents it with two
        spaces. If there is a mistake, the error and its position appear under the editor and your text is left alone.
      </p>

      <h2>What the error messages mean</h2>
      <p>
        These are the messages Chrome and Edge give for the mistakes people make most. Firefox and Safari word them
        differently. The position is where the parser gave up, which is often one character after the real mistake.
      </p>
      <DataTable
        head={["You typed", "Error", "Fix"]}
        rows={[
          [<code>{`{"a":1,}`}</code>, "Expected double-quoted property name", "Remove the comma after the last item."],
          [<code>{`{'a':1}`}</code>, "Expected property name or '}'", "Use double quotes. Single quotes are not allowed."],
          [<code>{`{"a":1 "b":2}`}</code>, "Expected ',' or '}' after property value", "Add the missing comma."],
          [<code>{`{"p":"C:\\dir"}`}</code>, "Bad escaped character", <>Double the backslash: <code>{`C:\\\\dir`}</code>.</>],
          [<code>{`{"a":01}`}</code>, "Unexpected number", "Drop the leading zero, or quote it if the zero matters."],
          [<code>{`{"a":True}`}</code>, "Unexpected token 'T'", <>That is Python output. Use <code>json.dumps()</code> rather than <code>print()</code>.</>],
          [<code>{`{"a":1}{"b":2}`}</code>, "Unexpected non-whitespace character after JSON", "This is two documents. Check them one at a time."],
          [<code>{`<!DOCTYPE html>`}</code>, "Unexpected token '<'", "The server sent a web page, usually an error or login page, not JSON."],
        ]}
      />

      <h2>Your values come back exactly as you pasted them</h2>
      <p>
        Many formatters read the JSON into JavaScript and print it again. JavaScript numbers are only exact up to
        9,007,199,254,740,991, so long IDs change without warning. Take this record:
      </p>
      <pre>
        <code>{`{"id":1234567890123456789,"price":19.90}`}</code>
      </pre>
      <p>
        Running it through <code>JSON.parse</code> and <code>JSON.stringify</code> gives a different ID and a shorter
        price:
      </p>
      <pre>
        <code>{`{"id":1234567890123456800,"price":19.9}`}</code>
      </pre>
      <p>This formatter only moves the whitespace, so both values survive:</p>
      <pre>
        <code>{`{
  "id": 1234567890123456789,
  "price": 19.90
}`}</code>
      </pre>
      <p>
        If your own API returns IDs that long, send them as strings. Any JavaScript client that parses them as numbers
        will hit the same rounding.
      </p>

      <h2>What a valid result doesn't tell you</h2>
      <ul>
        <li>
          <strong>Repeated keys pass.</strong> <code>{`{"id":1,"id":2}`}</code> is accepted, and most parsers keep only the
          last one. Both stay visible here, so look for them when a value seems to be ignored.
        </li>
        <li>
          <strong>The shape isn't checked.</strong> Valid JSON can still have a misspelled field or text where your API
          expects a number. That takes a JSON Schema validator.
        </li>
        <li>
          <strong>Comments fail.</strong> Files such as <code>tsconfig.json</code> allow <code>{`// comments`}</code>, but
          that is an extension (JSONC), not JSON.
        </li>
      </ul>
    </>
  ),
  faqs: [
    {
      q: "Is my JSON uploaded anywhere?",
      a: "No. Checking and formatting happen in your browser. The text is saved in this browser's local storage so it is still here when you come back. Clear the editor to replace it.",
    },
    {
      q: "What does Copy link put in the link?",
      a: "The whole document, after the # in the address. Browsers don't send that part to the server, but anyone who has the link can read it. Don't share a link that contains passwords or customer data.",
    },
    {
      q: "Does formatting change the order of my keys?",
      a: "No. Keys stay in the order you pasted them, including numeric keys, which JavaScript would normally move to the front.",
    },
    {
      q: "Why does the error point at the wrong place?",
      a: "The parser reports where it got stuck. With a missing comma or quote, everything still looks valid until the next symbol, so check just before the reported position.",
    },
  ],
  tools: [
    { label: "JSON ⇄ YAML Converter", to: "/workspace/json-yaml-converter" },
    { label: "JWT Decoder", to: "/workspace/jwt-decoder" },
    { label: "cURL Converter", to: "/workspace/curl-converter" },
  ],
  guides: [
    { label: "Formatting and debugging JSON", to: "/guides/json-formatting" },
    { label: "How JSON parsers work", to: "/guides/json-parsing-internals" },
  ],
};
