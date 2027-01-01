import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

const c = (text: string) => <code>{text}</code>;

export const jwtContent: ToolContent = {
  body: (
    <>
      <h2>Reading a token</h2>
      <p>
        A JWT is three pieces joined by dots. Press <strong>Try example</strong> and the first two turn into readable JSON:
      </p>
      <pre>
        <code>{`{ "alg": "HS256", "typ": "JWT" }

{
  "sub": "1234567890",
  "name": "Ada Lovelace",
  "iat": 1767225600,
  "exp": 1767229200
}`}</code>
      </pre>
      <p>
        The header says how the token was signed. The payload holds the facts about the user, called claims. This one was
        issued at midnight UTC on 1 January 2026 and expired an hour later, because <code>exp</code> is 3,600 seconds after{" "}
        <code>iat</code>. The third piece is the signature, which isn't JSON, so it is shown as it is.
      </p>

      <h2>Claims you will see most</h2>
      <DataTable
        head={["Claim", "Meaning", "Check this when access is refused"]}
        rows={[
          [c("exp"), "When it expires", "Is it in the past? This is the most common cause"],
          [c("nbf"), "Not valid before", "Is a server clock running behind?"],
          [c("iat"), "When it was issued", "Is it older than you expect, such as a cached token?"],
          [c("iss"), "Who issued it", "Does it match exactly, including a trailing slash?"],
          [c("aud"), "Who it is for", "Is it meant for a different API or environment?"],
          [c("sub"), "Who it is about", "Is it the right user?"],
          [<>{c("scope")} or {c("roles")}</>, "What it allows", "A 403 often means a permission is missing here"],
        ]}
      />

      <h2>Times are in seconds</h2>
      <p>
        JWT times count seconds since 1970, and JavaScript counts milliseconds. Mixing them up gives tokens that seem to have
        expired in January 1970, or that last for thousands of years.
      </p>
      <pre>
        <code>{`new Date(payload.exp * 1000)          // show it as a date
Math.floor(Date.now() / 1000) + 3600   // one hour from now`}</code>
      </pre>

      <h2>Decoding is not verifying</h2>
      <p>
        This page doesn't check the signature, and it doesn't warn you about expired tokens. Anyone can write a payload that
        says <code>{`"role": "admin"`}</code>, and it will decode perfectly well. Only a server holding the right key can
        tell whether a token is real, so never base access on a decoded payload. In Node.js, use a library function such
        as <code>jwt.verify()</code> and name the algorithms you accept.
      </p>
      <p>
        The payload isn't secret either. It is Base64URL text, so whoever holds the token can read it. Keep passwords and
        personal data out. The <Link to="/guides/jwt-security">JWT security guide</Link> covers the attacks that follow from
        getting this wrong.
      </p>

      <h2>If you pasted a live token</h2>
      <p>
        Decoding happens in your browser, and the token isn't uploaded. It is, however, saved in this browser's local
        storage so that it survives a reload. Until it expires, a token works like a password: clear the box when you are
        done on a shared computer, and use test tokens where you can.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Why does it say “Invalid JWT format”?",
      a: "The token needs exactly three parts with two dots. Check that the end wasn't cut off when you copied it. Five parts means it is an encrypted token (JWE), which can't be read without the key.",
    },
    {
      q: "Should I include the word Bearer?",
      a: "No. Bearer is part of the HTTP header, not the token. Paste only the part that starts with eyJ.",
    },
    {
      q: "Why do so many tokens start with eyJ?",
      a: "Because their header starts with {\" and that is how those characters look in Base64. It is a quick way to spot a JWT in a log file.",
    },
    {
      q: "Can I change the payload and use the token?",
      a: "No. The signature covers the header and the payload, so any change makes a correct server reject it. That is the signature's whole job.",
    },
  ],
  tools: [
    { label: "Base64 Encoder / Decoder", to: "/workspace/base64-tool" },
    { label: "JSON Formatter", to: "/workspace/json-formatter" },
    { label: "cURL Converter", to: "/workspace/curl-converter" },
  ],
  guides: [
    { label: "Decoding JWTs", to: "/guides/jwt-decoding" },
    { label: "JWT security", to: "/guides/jwt-security" },
  ],
};
