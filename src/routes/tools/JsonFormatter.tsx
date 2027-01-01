import { useMemo, useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import CodeEditor from "../../components/Editor";
import { ShareButton } from "../../components/CopyButton";
import { formatJson } from "../../lib/json";
import { useToolState } from "../../lib/useToolState";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";

const EXAMPLE = '{"name":"DevBox","tools":["json","regex","curl"],"limits":{"upload":false,"signup":false},"version":3}';

export default function JsonFormatter() {
  const [jsonInput, setJsonInput, getShareableUrl] = useToolState(
    "devbox-json-formatter",
    "{}",
    "data"
  );
  const [changed, setChanged] = useState(false);

  // Validate as you type, so problems show before pressing Format.
  const error = useMemo(() => {
    if (!jsonInput.trim()) return null;
    try {
      JSON.parse(jsonInput);
      return null;
    } catch (error: unknown) {
      return error instanceof Error ? error.message : "Invalid JSON";
    }
  }, [jsonInput]);

  const handleChange = (value: string) => {
    setChanged(true);
    setJsonInput(value);
  };

  const handleFormat = () => {
    if (error || !jsonInput.trim()) return;
    setJsonInput(formatJson(jsonInput));
  };

  return (
    <>
      <PageMeta canonicalPath="/workspace/json-formatter" />

      <Helmet>
        <title>JSON Formatter & Beautifier | DevBox</title>
        <meta
          name="description"
          content="Free online JSON formatter, beautifier, and validator. Format, validate, and share JSON data instantly with DevBox."
        />
        <meta
          name="keywords"
          content="JSON formatter, JSON beautifier, JSON validator, format JSON online, developer tools"
        />
        <meta property="og:title" content="JSON Formatter & Beautifier | DevBox" />
        <meta
          property="og:description"
          content="Easily format, beautify, and validate JSON data online. Share your formatted JSON using a simple link with DevBox."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/json-formatter"
        />
        <meta
          property="og:image"
          content="https://devbox-gamma.vercel.app/preview-json.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="JSON Formatter & Beautifier | DevBox" />
        <meta
          name="twitter:description"
          content="Free online JSON formatter and beautifier. Validate and share JSON instantly with DevBox."
        />
        <meta
          name="twitter:image"
          content="https://devbox-gamma.vercel.app/preview-json.png"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "JSON Formatter & Beautifier | DevBox",
            description:
              "Free online JSON formatter and validator for developers. Format and share JSON instantly.",
            url: "https://devbox-gamma.vercel.app/workspace/json-formatter",
            mainEntity: {
              "@type": "SoftwareApplication",
              name: "JSON Formatter",
              applicationCategory: "DeveloperTool",
              operatingSystem: "Web",
            },
            publisher: {
              "@type": "Organization",
              name: "DevBox",
              url: "https://devbox-gamma.vercel.app",
            },
          })}
        </script>
      </Helmet>

      <ToolPage
        title="Free Online JSON Formatter & Validator"
        description="Format messy JSON, validate its structure, and generate a shareable link without leaving the browser."
        actions={
          <>
            <Button variant="ghost" onClick={() => handleChange(EXAMPLE)}>
              Try example
            </Button>
            <ShareButton getUrl={getShareableUrl} />
            <Button onClick={handleFormat} disabled={Boolean(error) || !jsonInput.trim()}>
              Format JSON
            </Button>
          </>
        }
        docs={
          <>
            <h2>How to Use the JSON Formatter</h2>
            <ol>
              <li>Paste your JSON into the editor above.</li>
              <li>Click the <strong>Format JSON</strong> button.</li>
              <li>View your clean, readable JSON output instantly.</li>
              <li>Click <strong>Copy link</strong> to share your formatted JSON.</li>
            </ol>

            <h2>Catch the errors that break your JSON</h2>
            <p>
              Validation instantly surfaces the usual culprits: trailing commas, missing quotes, mismatched braces, and
              single quotes where JSON requires double quotes. Once it parses, the result looks like this:
            </p>
            <pre>
              <code>{`{
  "name": "DevBox",
  "tools": ["json", "regex", "curl"]
}`}</code>
            </pre>

            <h2>Why Use DevBox JSON Formatter?</h2>
            <ul>
              <li>Fast, secure, and works directly in your browser.</li>
              <li>Automatically detects syntax errors.</li>
              <li>Generates a shareable URL for collaboration.</li>
              <li>Your data is never uploaded: 100% client-side.</li>
            </ul>
          </>
        }
      >
        <CodeEditor
          label="JSON"
          value={jsonInput}
          onChange={handleChange}
          height={420}
          placeholder="Paste JSON here"
          footer={
            <p role="status" className="flex min-h-5 items-start gap-2">
              {error ? (
                <>
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                  <span className="min-w-0 text-destructive [overflow-wrap:anywhere]">{error}</span>
                </>
              ) : jsonInput.trim() && changed ? (
                <>
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  Valid JSON
                </>
              ) : (
                "Checked as you type"
              )}
            </p>
          }
        />
      </ToolPage>
    </>
  );
}
