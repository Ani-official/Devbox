import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import CodeEditor from "../../components/Editor";
import { ShareButton } from "../../components/CopyButton";
import { useToolState } from "../../lib/useToolState";
import Segmented from "../../components/Segmented";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";

function parseCurl(curl: string) {
  const cmd = curl.trim().slice(5);
  const urlMatch =
    cmd.match(/'(https?:\/\/[^']+)'|"https?:\/\/[^"]+"/) ||
    cmd.match(/https?:\/\/\S+/);
  const url = urlMatch ? urlMatch[0].replace(/['"]/g, "") : "";

  const headers: Record<string, string> = {};
  const headerRegex = /(?:-H|--header)\s+(?:'([^:']+):\s*([^']+)'|"([^:"]+):\s*([^"]+)")/g;
  let match;
  while ((match = headerRegex.exec(cmd)) !== null) {
    headers[match[1] ?? match[3]] = match[2] ?? match[4];
  }

  const dataMatch = cmd.match(
    /(?:--data-raw|--data-binary|--data|-d)\s+'([^']+)'|(?:--data-raw|--data-binary|--data|-d)\s+"([^"]+)"/
  );
  const body = dataMatch ? dataMatch[1] ?? dataMatch[2] : null;

  // Like curl itself: sending data without an explicit method means POST.
  const methodMatch = cmd.match(/(?:-X\s*|--request[\s=]+)["']?(\w+)/);
  const method = methodMatch ? methodMatch[1].toUpperCase() : body ? "POST" : "GET";

  return { url, method, headers, body };
}

function curlToFetch(curl: string): string {
  if (!curl.trim().startsWith("curl")) return "// Invalid cURL command";
  const { url, method, headers, body } = parseCurl(curl);

  return `fetch("${url}", {
  method: "${method}",
  headers: ${JSON.stringify(headers, null, 2)}${body ? `,\n  body: ${JSON.stringify(body)}` : ""}
})
  .then(res => res.json())
  .then(console.log)
  .catch(console.error);`;
}

function curlToAxios(curl: string): string {
  if (!curl.trim().startsWith("curl")) return "// Invalid cURL command";
  const { url, method, headers, body } = parseCurl(curl);
  const verb = method.toLowerCase();
  const config = `{ headers: ${JSON.stringify(headers, null, 2)} }`;

  let call = `axios.${verb}("${url}", ${config})`;
  if (["post", "put", "patch"].includes(verb)) {
    call = `axios.${verb}("${url}", ${body ? JSON.stringify(body) : "null"}, ${config})`;
  }

  return `import axios from "axios";

${call}
  .then(res => console.log(res.data))
  .catch(console.error);`;
}

const EXAMPLE = `curl -X POST https://api.example.com/login \\
  -H "Content-Type: application/json" \\
  -d '{"username":"ada","remember":true}'`;

export default function CurlConverter() {
  const [curlInput, setCurlInput, getShareableUrl] = useToolState(
    "devbox-curl-input",
    "",
    "curl"
  );
  const [target, setTarget] = useState<"fetch" | "axios">("fetch");

  const output = useMemo(() => {
    if (!curlInput.trim()) return "";
    try {
      return target === "fetch" ? curlToFetch(curlInput) : curlToAxios(curlInput);
    } catch {
      return "// Invalid cURL command";
    }
  }, [curlInput, target]);

  return (
    <>
      <PageMeta canonicalPath="/workspace/curl-converter" />
      <Helmet>
        <title>cURL to Fetch/Axios Converter | DevBox</title>
        <meta
          name="description"
          content="Convert cURL commands into Fetch or Axios code instantly. Test APIs and generate JavaScript code effortlessly."
        />
        <meta name="keywords" content="cURL converter, fetch converter, axios converter, API testing, online curl tool" />
        <meta property="og:title" content="cURL to Fetch/Axios Converter | DevBox" />
        <meta property="og:description" content="Free online tool to convert cURL commands to Fetch or Axios code for API testing." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://devbox-gamma.vercel.app/workspace/curl-converter" />
        <meta property="og:image" content="https://devbox-gamma.vercel.app/preview-curl.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="cURL to Fetch/Axios Converter | DevBox" />
        <meta name="twitter:description" content="Convert cURL commands into Fetch or Axios code online. Perfect for developers testing APIs." />
        <meta name="twitter:image" content="https://devbox-gamma.vercel.app/preview-curl.png" />
      </Helmet>

      <ToolPage
        title="cURL Converter"
        description={
          <>
            Quickly convert cURL commands into <strong>Fetch</strong> or <strong>Axios</strong> JavaScript code. Ideal for
            API testing or integrating requests into your projects.
          </>
        }
        actions={
          <>
            <Button variant="ghost" onClick={() => setCurlInput(EXAMPLE)}>
              Try example
            </Button>
            <ShareButton getUrl={getShareableUrl} />
          </>
        }
        docs={
          <>
            <h2>Tips for Developers</h2>
            <ul>
              <li>Use Fetch for lightweight front-end requests.</li>
              <li>Use Axios for advanced requests with interceptors or automatic JSON parsing.</li>
              <li>Verify headers and body are correctly converted for POST/PUT requests.</li>
              <li>Test APIs locally before integrating into production code.</li>
            </ul>

            <h2>Related Tools</h2>
            <ul>
              <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
              <li><Link to="/workspace/regex-tester">Regex Tester</Link></li>
              <li><Link to="/workspace/color-converter">Color Converter</Link></li>
              <li><Link to="/workspace/svg-optimizer">SVG Optimizer</Link></li>
              <li><Link to="/workspace/base64-tool">Base64 Encoder/Decoder</Link></li>
            </ul>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <CodeEditor
            label="cURL command"
            value={curlInput}
            onChange={setCurlInput}
            language="shell"
            placeholder="Paste a command starting with curl"
          />
          <CodeEditor
            label="Output"
            value={output}
            readOnly
            language="javascript"
            placeholder="JavaScript appears here"
            actions={
              <Segmented
                label="Output format"
                value={target}
                onChange={setTarget}
                options={[
                  { value: "fetch", label: "Fetch" },
                  { value: "axios", label: "Axios" },
                ]}
              />
            }
          />
        </div>
      </ToolPage>
    </>
  );
}
