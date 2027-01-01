import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

export const curlContent: ToolContent = {
  body: (
    <>
      <h2>A worked example</h2>
      <p>API docs usually give you something like this:</p>
      <pre>
        <code>{`curl https://api.example.com/v1/orders \\
  -H 'Authorization: Bearer TOKEN' \\
  -H 'Content-Type: application/json' \\
  -d '{"sku":"A-100","qty":2}'`}</code>
      </pre>
      <p>The converter turns it into:</p>
      <pre>
        <code>{`fetch("https://api.example.com/v1/orders", {
  method: "POST",
  headers: {
  "Authorization": "Bearer TOKEN",
  "Content-Type": "application/json"
},
  body: "{\\"sku\\":\\"A-100\\",\\"qty\\":2}"
})`}</code>
      </pre>
      <p>
        The command never says POST. cURL switches to it when you send data, so the converter does too. In your own code,
        replace the escaped body with <code>{`JSON.stringify({ sku: "A-100", qty: 2 })`}</code>, which is easier to read
        and edit.
      </p>

      <h2>What is converted, and what isn't</h2>
      <p>
        The converter covers the options found in most API examples. Anything else is left out of the result without a
        warning, so compare the two when a command uses options from the second half of this table.
      </p>
      <DataTable
        head={["Option", "Converted?", "What to do"]}
        rows={[
          [<><code>-X</code>, <code>--request</code></>, "Yes", "Any method, including PUT, PATCH and DELETE."],
          [<><code>-H</code>, <code>--header</code></>, "Yes", "Put each header in quotes."],
          [<><code>-d</code>, <code>--data</code>, <code>--data-raw</code>, <code>--data-binary</code></>, "First one only", "Put the data in quotes. Join several -d values with & yourself."],
          [<><code>-u user:pass</code></>, "No", <>Add an <code>Authorization: Basic …</code> header. The <Link to="/workspace/base64-tool">Base64 tool</Link> encodes the value.</>],
          [<><code>-b</code>, <code>--cookie</code></>, "No", <>In a browser, use <code>{`credentials: "include"`}</code> instead.</>],
          [<><code>-F</code>, <code>--form</code></>, "No", <>Build a <code>FormData</code> object and pass it as the body.</>],
          [<><code>--json</code></>, "No", <>Rewrite it as <code>-d</code> plus a JSON <code>Content-Type</code> header.</>],
          [<><code>-G</code></>, "No", "Move the data into the URL after a question mark."],
        ]}
      />

      <h2>Three reasons the converted request may still fail</h2>
      <h3>The server blocks browsers</h3>
      <p>
        cURL ignores cross-origin rules and browsers enforce them. If the command works in a terminal but the page reports
        a CORS error, the API has to allow your site. Otherwise, make the call from your own server.
      </p>
      <h3>The content type changed</h3>
      <p>
        With <code>-d</code> and no <code>Content-Type</code>, cURL sends <code>application/x-www-form-urlencoded</code>.{" "}
        <code>fetch</code> sends a text body as <code>text/plain</code>. If the original had no such header, add the
        form-encoded one to keep the request the same.
      </p>
      <h3>The response isn't JSON</h3>
      <p>
        The generated code calls <code>res.json()</code>, which fails on an empty reply such as 204 No Content. Use{" "}
        <code>res.text()</code> there. Remember also that <code>fetch</code> treats a 404 or 500 as a success, so check{" "}
        <code>res.ok</code>. Axios throws for those by itself.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Why does it say “Invalid cURL command”?",
      a: "The text has to begin with the word curl. Remove anything before it, such as a $ prompt copied from the documentation.",
    },
    {
      q: "Why is the URL empty in the result?",
      a: "The address needs http:// or https://. cURL accepts a bare example.com, but fetch would treat that as a path on your own site, so the converter only picks up full addresses.",
    },
    {
      q: "Can I paste a command copied from browser developer tools?",
      a: "Yes, choose “Copy as cURL (bash)”. The Windows cmd version escapes quotes differently and won't convert properly. Cookies passed with -b are left out.",
    },
    {
      q: "Is it safe to paste a command that contains an API key?",
      a: "The command is converted in your browser and isn't uploaded, but it is saved in this browser's local storage and included in any link you copy. Replace real keys with a placeholder first.",
    },
  ],
  tools: [
    { label: "JSON Formatter", to: "/workspace/json-formatter" },
    { label: "Base64 Encoder / Decoder", to: "/workspace/base64-tool" },
    { label: "JWT Decoder", to: "/workspace/jwt-decoder" },
  ],
  guides: [
    { label: "From cURL to fetch", to: "/guides/curl-to-fetch" },
    { label: "Anatomy of an HTTP request", to: "/guides/http-request-anatomy" },
  ],
};
