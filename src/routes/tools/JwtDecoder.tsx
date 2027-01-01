import { Link } from "react-router-dom";
import { useMemo } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";
import { CopyButton } from "../../components/CopyButton";
import Panel from "../../components/Panel";
import { decodeBase64 } from "../../lib/base64";
import { formatJson } from "../../lib/json";
import { useToolState } from "../../lib/useToolState";

function decodeJWT(token: string) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid JWT format");

    const decode = (str: string) => {
      const json = decodeBase64(str);
      JSON.parse(json); // throws if this part is not JSON
      return formatJson(json);
    };

    const header = decode(parts[0]);
    const payload = decode(parts[1]);
    const signature = parts[2];

    return { header, payload, signature, error: null };
  } catch (error: unknown) {
    return {
      header: null,
      payload: null,
      signature: null,
      error: error instanceof Error ? error.message : "Invalid JWT",
    };
  }
}

const EXAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSIsImlhdCI6MTc2NzIyNTYwMCwiZXhwIjoxNzY3MjI5MjAwfQ.c2lnbmF0dXJlLWZvci1kZW1vLW9ubHk";

export default function JwtDecoder() {
  const [input, setInput] = useToolState("jwtDecoder_input", "", "jwt");
  const result = useMemo(() => (input.trim() ? decodeJWT(input.trim()) : null), [input]);
  const valid = result && !result.error;

  const sections = [
    { title: "Header", height: "h-32", text: valid ? (result.header ?? "") : "" },
    { title: "Payload", height: "h-64", text: valid ? (result.payload ?? "") : "" },
    { title: "Signature", height: "h-20", text: valid ? (result.signature ?? "") : "" },
  ];

  return (
    <>
      <PageMeta canonicalPath="/workspace/jwt-decoder" />
      <Helmet>
        <title>JWT Decoder & Inspector | DevBox</title>
        <meta
          name="description"
          content="Free online JWT decoder. Paste any JSON Web Token to instantly inspect its header, payload, and signature. No login required — 100% client-side."
        />
        <meta
          name="keywords"
          content="JWT decoder, JSON Web Token decoder, JWT inspector, decode JWT online, JWT header payload"
        />
        <meta property="og:title" content="JWT Decoder & Inspector | DevBox" />
        <meta
          property="og:description"
          content="Decode and inspect JSON Web Tokens (JWT) instantly. View header, payload, and signature in a clean readable format."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/jwt-decoder"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JWT Decoder",
            applicationCategory: "DeveloperTool",
            operatingSystem: "Web",
            description:
              "Free online JSON Web Token (JWT) decoder. Inspect header, payload, and signature instantly.",
            url: "https://devbox-gamma.vercel.app/workspace/jwt-decoder",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })}
        </script>
      </Helmet>

      <ToolPage
        title="JWT Decoder & Inspector"
        description="Paste a JSON Web Token to decode its header, payload, and signature. Decoding runs in your browser, so the token is never sent to a server."
        actions={
          <>
            <Button variant="ghost" onClick={() => setInput(EXAMPLE)}>
              Try example
            </Button>
          </>
        }
        docs={
          <>
            <h2>How to Use the JWT Decoder</h2>
          <ol>
            <li>Paste your full JWT token into the input field.</li>
            <li>The decoder automatically splits the token into its three parts: header, payload, and signature.</li>
            <li>View each decoded part in its own panel.</li>
            <li>Use the copy button on a panel to copy that part to your clipboard.</li>
          </ol>
          <h2>What is a JSON Web Token (JWT)?</h2>
          <p>
            A JSON Web Token (JWT) is a compact, URL-safe token format used to securely transmit information between
            parties as a JSON object. JWTs are commonly used for authentication and authorization in web applications
            and REST APIs.
          </p>
          <p>
            A JWT consists of three Base64URL-encoded parts separated by dots (<code>.</code>):
          </p>
          <ul>
            <li><strong>Header</strong> — specifies the token type (<code>JWT</code>) and the signing algorithm (e.g., <code>HS256</code>, <code>RS256</code>).</li>
            <li><strong>Payload</strong> — contains claims: data like user ID, roles, expiration time (<code>exp</code>), issued-at time (<code>iat</code>), and custom fields.</li>
            <li><strong>Signature</strong> — used to verify the token hasn't been tampered with. It is computed by signing the encoded header and payload with a secret or private key.</li>
          </ul>
          <h2>Common JWT Payload Claims</h2>
          <ul>
            <li><code>sub</code> — Subject: identifies the user or entity the token refers to.</li>
            <li><code>iss</code> — Issuer: the server or service that created the token.</li>
            <li><code>exp</code> — Expiration time: Unix timestamp after which the token is invalid.</li>
            <li><code>iat</code> — Issued at: Unix timestamp when the token was created.</li>
            <li><code>aud</code> — Audience: intended recipients of the token.</li>
            <li><code>roles</code> / <code>scope</code> — Custom claims for authorization (not standardized).</li>
          </ul>
          <h2>Security Note</h2>
          <p>
            This decoder runs entirely in your browser — no token data is sent to any server. However, never paste
            production tokens containing sensitive data into any public online tool. Use this tool for debugging
            tokens in development environments only.
          </p>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
            <li><Link to="/workspace/base64-tool">Base64 Encoder / Decoder</Link></li>
            <li><Link to="/workspace/curl-converter">cURL Converter</Link></li>
          </ul>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Panel title={<label htmlFor="jwt-input">JWT token</label>} className="flex flex-col">
            <Textarea
              id="jwt-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your JWT here"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              aria-invalid={Boolean(result?.error)}
              aria-describedby="jwt-status"
              className="field-sizing-fixed min-h-52 flex-1 resize-none rounded-none border-0 p-4 font-mono leading-relaxed break-all focus-visible:ring-2 focus-visible:ring-inset md:min-h-96"
            />
            <p
              id="jwt-status"
              role="status"
              className={`border-t px-4 py-2.5 text-[0.8125rem] ${result?.error ? "text-destructive" : "text-muted-foreground"}`}
            >
              {result?.error
                ? "This is not a valid JWT. A token has three Base64URL parts separated by dots."
                : valid
                  ? "Decoded. The signature is not verified."
                  : "Waiting for a token"}
            </p>
          </Panel>

          <div className="grid min-w-0 content-start gap-4">
            {sections.map(({ title, height, text }) => (
              <Panel key={title} title={title} actions={<CopyButton value={text} label={title.toLowerCase()} />}>
                <pre tabIndex={0} className={`${height} overflow-auto -outline-offset-2 p-4 font-mono text-[0.8125rem] leading-relaxed break-words whitespace-pre-wrap`}>
                  {text || <span className="text-muted-foreground">Appears here once decoded</span>}
                </pre>
              </Panel>
            ))}
          </div>
        </div>
      </ToolPage>
    </>
  );
}
