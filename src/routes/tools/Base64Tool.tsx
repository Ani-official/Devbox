import { useState, useEffect } from "react";
import CodeEditor from "../../components/Editor";
import { ShareButton } from "../../components/CopyButton";
import { decodeBase64, encodeBase64 } from "../../lib/base64";
import { useToolState } from "../../lib/useToolState";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";
import { base64Content } from "../../content/tools/base64";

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
        content={base64Content}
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
