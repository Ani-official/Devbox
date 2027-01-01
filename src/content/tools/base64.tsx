import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

const c = (text: string) => <code>{text}</code>;

export const base64Content: ToolContent = {
  body: (
    <>
      <h2>Both directions at once</h2>
      <p>
        There is no mode to choose. Whatever you paste is encoded in one panel and, if it is valid Base64, decoded in the
        other. When the Decoded panel stays empty, the input isn't Base64 or the bytes inside it aren't text.
      </p>
      <DataTable
        head={["Text", "Base64", "Worth noticing"]}
        rows={[
          [c("abc"), c("YWJj"), "Three bytes fit exactly into four characters"],
          [c("ab"), c("YWI="), "One = fills the gap"],
          [c("a"), c("YQ=="), "Two = fill a bigger gap. There are never three"],
          [c("user:pass"), c("dXNlcjpwYXNz"), "What HTTP Basic authentication sends"],
          [c("naïve café ☕"), c("bmHDr3ZlIGNhZsOpIOKYlQ=="), "Accents and emoji are encoded as UTF-8"],
        ]}
      />

      <h2>How much bigger it gets</h2>
      <p>
        Every three bytes become four characters. The familiar “33% larger” holds for big inputs. Small ones cost more
        because of padding.
      </p>
      <DataTable
        head={["Original", "As Base64", "Increase"]}
        rows={[
          ["1 byte", "4 characters", "300%"],
          ["10 bytes", "16 characters", "60%"],
          ["100 bytes", "136 characters", "36%"],
          ["10,000 bytes", "13,336 characters", "33%"],
        ]}
      />
      <p>
        That is why putting a 2 KB icon straight into CSS can make sense and a 200 KB photo doesn't. The photo grows by
        about 67 KB and can no longer be cached separately from the stylesheet.
      </p>

      <h2>When decoding goes wrong</h2>
      <h3>The string has - or _ in it</h3>
      <p>
        That is Base64URL, the version used in web addresses and tokens. It replaces <code>+</code> and <code>/</code> and
        usually drops the padding. This page accepts both versions, and line breaks and missing <code>=</code> signs are
        fine too. In your own code, <code>atob()</code> rejects Base64URL.
      </p>
      <h3>Ordinary words look like Base64</h3>
      <p>
        The word <code>test</code> uses only valid characters, so it counts as Base64, but it decodes to bytes that aren't
        readable text. Nothing in a string proves that it was encoded. You need to know where it came from.
      </p>
      <h3>Accents come out as “Ã©”</h3>
      <p>
        <code>atob()</code> returns one character per byte, while é takes two bytes in UTF-8. In JavaScript, decode the
        bytes properly:
      </p>
      <pre>
        <code>{`const bytes = Uint8Array.from(atob(value), (ch) => ch.charCodeAt(0));
const text = new TextDecoder().decode(bytes);`}</code>
      </pre>

      <h2>It hides nothing</h2>
      <p>
        Base64 has no key. Anyone who sees <code>dXNlcjpwYXNz</code> can read <code>user:pass</code>, as you just did.
        Kubernetes Secrets, Basic authentication headers and <Link to="/workspace/jwt-decoder">JWT payloads</Link> are all
        readable this way, so protect them like plain text.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Can I convert an image or a PDF?",
      a: "Not on this page. It works with text. On macOS or Linux, run base64 on the file in a terminal. In PowerShell, use [Convert]::ToBase64String([IO.File]::ReadAllBytes(\"C:\\full\\path\\file.png\")).",
    },
    {
      q: "Why does my terminal give a different result for the same text?",
      a: "Usually a hidden line break. echo adds one, so echo \"abc\" | base64 gives YWJjCg== and not YWJj. Use printf '%s' \"abc\" | base64.",
    },
    {
      q: "Does capitalization matter?",
      a: "Yes. A and a stand for different values, so a string that was lowercased, for example in a case-insensitive database column, can't be recovered.",
    },
    {
      q: "Is my text uploaded?",
      a: "No, encoding and decoding happen in your browser. The input is saved in this browser's local storage until you change it, so clear it if you share the computer.",
    },
  ],
  tools: [
    { label: "JWT Decoder", to: "/workspace/jwt-decoder" },
    { label: "cURL Converter", to: "/workspace/curl-converter" },
    { label: "JSON Formatter", to: "/workspace/json-formatter" },
  ],
  guides: [
    { label: "Base64 encoding explained", to: "/guides/base64-encoding" },
    { label: "Base64, bit by bit", to: "/guides/base64-bit-mechanics" },
    { label: "How character encoding works", to: "/guides/character-encoding" },
  ],
};
