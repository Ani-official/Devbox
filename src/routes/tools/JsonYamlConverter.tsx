import { Link } from "react-router-dom";
import { useState } from "react";
import yaml from "js-yaml";
import CodeEditor from "../../components/Editor";
import { ShareButton } from "../../components/CopyButton";
import { shareUrl, useToolState } from "../../lib/useToolState";
import Segmented from "../../components/Segmented";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";

type Mode = "json-to-yaml" | "yaml-to-json";

const EXAMPLES: Record<Mode, string> = {
  "json-to-yaml": '{"service":"web","ports":["80:80","443:443"],"env":{"NODE_ENV":"production"}}',
  "yaml-to-json": "service: web\nports:\n  - 80:80\n  - 443:443\nenv:\n  NODE_ENV: production\n",
};

export default function JsonYamlConverter() {
  const [savedMode, setMode] = useToolState("jsonYaml_mode", "json-to-yaml", "mode");
  const mode: Mode = savedMode === "yaml-to-json" ? "yaml-to-json" : "json-to-yaml";
  const [input, setInput] = useToolState(
    "jsonYaml_input",
    "",
    "input"
  );
  const [output, setOutput] = useToolState("jsonYaml_output", "");
  const [error, setError] = useState<string>("");
  const [from, to] = mode === "json-to-yaml" ? ["JSON", "YAML"] : ["YAML", "JSON"];

  const handleConvert = () => {
    setError("");
    try {
      if (mode === "json-to-yaml") {
        setOutput(yaml.dump(JSON.parse(input)));
      } else {
        setOutput(JSON.stringify(yaml.load(input), null, 2));
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Invalid input format");
      setOutput("");
    }
  };

  // Flipping direction carries the last result over as the new input.
  const switchMode = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    setInput(output);
    setOutput("");
    setError("");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  return (
    <>
      <PageMeta canonicalPath="/workspace/json-yaml-converter" />
      <Helmet>
        <title>JSON to YAML Converter (and YAML to JSON) | DevBox</title>
        <meta
          name="description"
          content="Free online JSON to YAML converter and YAML to JSON converter. Paste your data and get an instant, accurate conversion with syntax highlighting."
        />
        <meta
          name="keywords"
          content="JSON to YAML, YAML to JSON, convert JSON YAML, JSON YAML converter online, developer tools"
        />
        <meta property="og:title" content="JSON ⇄ YAML Converter | DevBox" />
        <meta
          property="og:description"
          content="Convert between JSON and YAML formats instantly. Free online tool for developers."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/json-yaml-converter"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JSON ⇄ YAML Converter",
            applicationCategory: "DeveloperTool",
            operatingSystem: "Web",
            description:
              "Free online tool to convert between JSON and YAML formats instantly.",
            url: "https://devbox-gamma.vercel.app/workspace/json-yaml-converter",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })}
        </script>
      </Helmet>

      <ToolPage
        title="JSON ⇄ YAML Converter"
        description="Convert JSON to YAML or YAML to JSON, right in your browser."
        actions={
          <>
            <Button variant="ghost" onClick={clearAll} disabled={!input && !output}>
              Reset
            </Button>
            <Button variant="ghost" onClick={() => setInput(EXAMPLES[mode])}>
              Try example
            </Button>
            <ShareButton getUrl={() => shareUrl({ input, mode })} />
            <Button onClick={handleConvert} disabled={!input.trim()}>
              Convert to {to}
            </Button>
          </>
        }
        docs={
          <>
            <h2>How to Use the JSON ⇄ YAML Converter</h2>
          <ol>
            <li>Choose direction: <strong>JSON → YAML</strong> or <strong>YAML → JSON</strong> with the direction switch.</li>
            <li>Paste your input into the input panel.</li>
            <li>Click <strong>Convert</strong> to see the output.</li>
            <li>Use <strong>Reset</strong> to clear both panels and start fresh.</li>
            <li>Click <strong>Copy link</strong> to copy a link with your current input pre-filled.</li>
          </ol>
          <h2>JSON vs YAML — Key Differences</h2>
          <ul>
            <li>
              <strong>JSON (JavaScript Object Notation)</strong> — uses curly braces, quotes around keys, and explicit
              commas. Universally supported by APIs, databases, and programming languages. Strict syntax.
            </li>
            <li>
              <strong>YAML (YAML Ain't Markup Language)</strong> — uses indentation instead of braces, no quotes required
              for most strings. More human-readable and commonly used in configuration files (Docker Compose, Kubernetes,
              GitHub Actions, Ansible).
            </li>
          </ul>
          <h2>When to Use Each Format</h2>
          <ul>
            <li>Use <strong>JSON</strong> for REST APIs, request/response payloads, and data exchange between services.</li>
            <li>Use <strong>YAML</strong> for configuration files, CI/CD pipelines, and infrastructure-as-code tools where human readability matters.</li>
            <li>Convert <strong>JSON → YAML</strong> when migrating API responses into config files or Helm charts.</li>
            <li>Convert <strong>YAML → JSON</strong> when your API or tool requires JSON input and you only have a YAML config.</li>
          </ul>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/json-formatter">JSON Formatter & Validator</Link></li>
            <li><Link to="/workspace/curl-converter">cURL Converter</Link></li>
            <li><Link to="/workspace/jwt-decoder">JWT Decoder</Link></li>
          </ul>
          </>
        }
      >
        <div className="mb-4">
          <Segmented<Mode>
            label="Conversion direction"
            value={mode}
            onChange={switchMode}
            options={[
              { value: "json-to-yaml", label: "JSON to YAML" },
              { value: "yaml-to-json", label: "YAML to JSON" },
            ]}
          />
        </div>

        <div className="grid items-start gap-4 md:grid-cols-2">
          <CodeEditor
            label={`${from} input`}
            value={input}
            onChange={setInput}
            language={from.toLowerCase()}
            placeholder={`Paste ${from} here`}
            footer={
              error ? (
                <p role="alert" className="font-mono whitespace-pre-wrap text-destructive [overflow-wrap:anywhere]">
                  {error}
                </p>
              ) : (
                "Errors are shown here"
              )
            }
          />
          <CodeEditor
            label={`${to} output`}
            value={output}
            readOnly
            language={to.toLowerCase()}
            placeholder="Converted output"
          />
        </div>
      </ToolPage>
    </>
  );
}
