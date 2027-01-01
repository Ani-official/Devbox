import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import CodeEditor from "../../components/Editor";
import { ShareButton } from "../../components/CopyButton";
import { decodeBase64, encodeBase64 } from "../../lib/base64";
import { useToolState } from "../../lib/useToolState";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";

export default function Base64Tool() {
  const [input, setInput, getShareableUrl] = useToolState(
    "devbox-base64-input",
    "",
    "base64"
  );

  const [encoded, setEncoded] = useState<string>("");
  const [decoded, setDecoded] = useState<string>("");

  useEffect(() => {
    if (!input) {
      setEncoded("");
      setDecoded("");
      return;
    }

    setEncoded(encodeBase64(input));
    try {
      setDecoded(decodeBase64(input).replace(/[\r\n]+$/, ""));
    } catch {
      setDecoded(""); // plain text input: nothing to decode
    }
  }, [input]);

  return (
    <>
      <PageMeta canonicalPath="/workspace/base64-tool" />
      <Helmet>
        <title>Base64 Encoder/Decoder | DevBox</title>
        <meta
          name="description"
          content="Encode and decode Base64 strings quickly and safely. Free online Base64 encoder and decoder tool for developers."
        />
        <meta
          name="keywords"
          content="Base64 encoder, Base64 decoder, Base64 tool, encode decode Base64, Base64 converter"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Base64 Encoder/Decoder | DevBox" />
        <meta
          property="og:description"
          content="Free online Base64 encoder and decoder. Encode or decode strings safely."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/base64-tool"
        />
        <meta
          property="og:image"
          content="https://devbox-gamma.vercel.app/preview-base64.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Base64 Encoder/Decoder | DevBox" />
        <meta
          name="twitter:description"
          content="Encode and decode Base64 strings online with DevBox's free tool."
        />
        <meta
          name="twitter:image"
          content="https://devbox-gamma.vercel.app/preview-base64.png"
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Base64 Tool",
            applicationCategory: "DeveloperTool",
            operatingSystem: "Web",
            description:
              "Online Base64 encoder and decoder for strings and data.",
            url: "https://devbox-gamma.vercel.app/workspace/base64-tool",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          })}
        </script>
      </Helmet>

      <ToolPage
        title="Base64 Encoder / Decoder"
        description="Type text to encode it, or paste Base64 to decode it. Both results update as you type."
        actions={
          <>
            <Button variant="ghost" onClick={() => setInput("Hello DevBox!")}>
              Try example
            </Button>
            <ShareButton getUrl={getShareableUrl} />
          </>
        }
        docs={
          <>
            <h2>How to Use the Base64 Tool</h2>
          <ol>
            <li>Type or paste text into the <strong>Input</strong> field.</li>
            <li>The <strong>Encoded (Base64)</strong> panel shows your input encoded as a Base64 string instantly.</li>
            <li>The <strong>Decoded (UTF-8)</strong> panel shows the decoded text if you paste a valid Base64 string.</li>
            <li>Click <strong>Try example</strong> to load a sample input and see the tool in action.</li>
            <li>Use <strong>Copy link</strong> to copy a link with your current input pre-filled.</li>
          </ol>
          <h2>What is Base64?</h2>
          <p>
            Base64 is a binary-to-text encoding scheme that represents binary data using a set of 64 printable
            ASCII characters (A–Z, a–z, 0–9, <code>+</code>, and <code>/</code>). It is widely used to safely
            transmit binary data over systems that only support plain text, such as email (MIME), HTTP headers,
            and JSON payloads.
          </p>
          <p>
            Base64 encoding increases the size of the data by approximately 33%, but ensures that the content
            survives transmission through text-only channels without corruption.
          </p>
          <h2>Common Use Cases</h2>
          <ul>
            <li>Encoding images or binary files to embed directly in HTML, CSS, or JSON.</li>
            <li>Transmitting data in JWT tokens (the header and payload sections are Base64URL-encoded).</li>
            <li>Encoding credentials in HTTP Basic Authentication headers.</li>
            <li>Storing binary data in databases or configuration files that only support text.</li>
            <li>Encoding email attachments in the MIME standard.</li>
          </ul>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
            <li><Link to="/workspace/jwt-decoder">JWT Decoder</Link></li>
            <li><Link to="/workspace/curl-converter">cURL Converter</Link></li>
          </ul>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 md:col-span-2">
            <CodeEditor
              label="Input"
              value={input}
              onChange={setInput}
              language="text"
              height={200}
              placeholder="Type or paste text or Base64"
            />
          </div>
          <CodeEditor
            label="Encoded (Base64)"
            value={encoded}
            readOnly
            language="text"
            height={200}
            placeholder="Encoded output"
          />
          <CodeEditor
            label="Decoded (UTF-8)"
            value={decoded}
            readOnly
            language="text"
            height={200}
            placeholder={input ? "The input is not Base64 text" : "Decoded output"}
          />
        </div>
      </ToolPage>
    </>
  );
}
