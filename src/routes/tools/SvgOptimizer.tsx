import { Link } from "react-router-dom";
import { useState } from "react";
import { Download } from "lucide-react";
import CodeEditor from "../../components/Editor";
import { CopyButton, ShareButton } from "../../components/CopyButton";
import { useOptimizedSvg } from "../../lib/svg";
import { useToolState } from "../../lib/useToolState";
import Panel from "../../components/Panel";
import Segmented from "../../components/Segmented";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";

const EXAMPLE = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Exported from a design tool -->
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24">
  <title>Layers</title>
  <desc>Created with an editor</desc>
  <metadata>layer-data</metadata>
  <path fill="#2347c5" d="M12 2 2 7l10 5 10-5-10-5z" />
  <path fill="#8fadff" d="M2 12l10 5 10-5-2.5-1.25L12 14.5l-7.5-3.75z" />
</svg>`;

const byteSize = (text: string) => new Blob([text]).size;
const formatBytes = (bytes: number) => (bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`);

/**
 * Previewing through <img> keeps the markup inert: scripts inside an SVG from a
 * shared link cannot run. An <img> needs the xmlns that inline SVG may omit.
 */
function previewUrl(svg: string) {
  const markup = /<svg[^>]*\sxmlns=/.test(svg) ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
}

export default function SvgOptimizer() {
  const [svgInput, setSvgInput, getShareableUrl] = useToolState(
    "svg-optimizer",
    "",
    "data"
  );
  const { svg, error, pending } = useOptimizedSvg(svgInput);
  // Hand edits to the result last until the optimizer produces a new one.
  const [edit, setEdit] = useState<{ of: string; value: string } | null>(null);
  const optimizedSvg = edit?.of === svg ? edit.value : svg;
  const [activeTab, setActiveTab] = useState<"code" | "preview">("preview");
  const [failedPreview, setFailedPreview] = useState("");

  const before = byteSize(svgInput);
  const after = byteSize(optimizedSvg);
  const saved = before > 0 ? Math.round((1 - after / before) * 100) : 0;
  const summary = <Summary after={after} saved={saved} error={error} pending={pending} />;

  const handleDownload = () => {
    const blob = new Blob([optimizedSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "optimized.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageMeta canonicalPath="/workspace/svg-optimizer" />
      <Helmet>
        <title>SVG Optimizer | DevBox</title>
        <meta
          name="description"
          content="Minify and optimize SVG files for better performance. Free online tool for designers and developers."
        />
        <meta
          name="keywords"
          content="SVG optimizer, SVG minifier, online SVG tool, optimize SVG"
        />

        {/* Open Graph */}
        <meta property="og:title" content="SVG Optimizer | DevBox" />
        <meta
          property="og:description"
          content="Free online tool to optimize and minify SVG files for better performance."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/svg-optimizer"
        />
        <meta
          property="og:image"
          content="https://devbox-gamma.vercel.app/preview-svg.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SVG Optimizer | DevBox" />
        <meta
          name="twitter:description"
          content="Optimize SVG files online for faster loading and smaller file size."
        />
        <meta
          name="twitter:image"
          content="https://devbox-gamma.vercel.app/preview-svg.png"
        />

        {/* Canonical */}
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SVG Optimizer",
            applicationCategory: "DeveloperTool",
            operatingSystem: "Web",
            description:
              "Online SVG optimizer to minify and improve performance of SVG files.",
            url: "https://devbox-gamma.vercel.app/workspace/svg-optimizer",
          })}
        </script>
      </Helmet>

      <ToolPage
        title="SVG Optimizer"
        description="Paste your SVG markup to remove bloat and minify it without changing how it looks."
        actions={
          <>
            <Button variant="ghost" onClick={() => setSvgInput(EXAMPLE)}>
              Try example
            </Button>
            <ShareButton getUrl={getShareableUrl} />
            <Button onClick={handleDownload} disabled={!optimizedSvg}>
              <Download /> Download SVG
            </Button>
          </>
        }
        docs={
          <>
            <h2>How to Use the SVG Optimizer</h2>
          <ol>
            <li>Paste your SVG markup into the input editor.</li>
            <li>It is optimized as you type, and the size saving is shown under the result.</li>
            <li>Switch between <strong>Preview</strong> and <strong>Code</strong> to review the cleaned SVG.</li>
            <li>Copy the optimized SVG or download it as a file.</li>
            <li>Use <strong>Copy link</strong> to generate a link with your current SVG pre-filled.</li>
          </ol>
          <h2>What Does SVG Optimization Do?</h2>
          <p>
            SVG files exported from design tools like Figma, Illustrator, or Inkscape often contain significant
            bloat: editor metadata, unused definitions, redundant group wrappers, and verbose attribute formats.
            Optimization strips this out while preserving the visual output. This tool runs{" "}
            <a href="https://svgo.dev" target="_blank" rel="noreferrer">SVGO</a>, the standard open-source SVG
            optimizer, in your browser.
          </p>
          <p>Optimizations applied:</p>
          <ul>
            <li>Removing XML declarations and editor-specific metadata (e.g., <code>{"<sodipodi:...>"}</code>).</li>
            <li>Removing unused definitions and ids, hidden elements, and empty containers.</li>
            <li>Collapsing redundant <code>{"<g>"}</code> wrapper elements.</li>
            <li>Stripping empty attributes and default values.</li>
            <li>Removing developer comments and whitespace.</li>
            <li>Shortening path data and rounding coordinates to three decimal places.</li>
          </ul>
          <p>
            Your own <code>{"<title>"}</code> and <code>{"<desc>"}</code> text is kept, because screen readers use it,
            and icon sprites keep their <code>{"<symbol>"}</code> elements and ids. If other code refers to an id
            inside a single SVG, check that it is still there.
          </p>
          <h2>Why Optimize SVGs?</h2>
          <ul>
            <li><strong>Faster page loads</strong> — smaller file sizes mean less data for browsers to download and parse.</li>
            <li><strong>Cleaner code</strong> — optimized SVGs are easier to read and hand-edit if needed.</li>
            <li><strong>Better performance</strong> — fewer DOM nodes in inline SVGs speed up browser rendering.</li>
            <li><strong>Reduced storage</strong> — important when serving many icons or illustrations from a CDN.</li>
          </ul>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/color-converter">Color Converter</Link></li>
            <li><Link to="/workspace/base64-tool">Base64 Encoder / Decoder</Link></li>
            <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
          </ul>
          </>
        }
      >
        <div className="grid items-start gap-4 md:grid-cols-2">
          <CodeEditor
            label="SVG input"
            value={svgInput}
            onChange={setSvgInput}
            language="xml"
            placeholder="Paste SVG markup here"
            footer={before ? `Original: ${formatBytes(before)}` : "Waiting for SVG markup"}
          />

          <div className="min-w-0">
            {activeTab === "code" ? (
              <CodeEditor
                label="Optimized"
                value={optimizedSvg}
                onChange={(value) => setEdit({ of: svg, value })}
                language="xml"
                placeholder="Optimized markup"
                actions={<ViewSwitch value={activeTab} onChange={setActiveTab} />}
                footer={summary}
              />
            ) : (
              <Panel
                title="Optimized"
                actions={
                  <>
                    <ViewSwitch value={activeTab} onChange={setActiveTab} />
                    <CopyButton value={optimizedSvg} label="optimized SVG" />
                  </>
                }
                footer={summary}
              >
                {/* A mid-grey checkerboard in both themes, so black and white artwork both show. */}
                <div
                  className={`flex h-80 items-center justify-center p-6 ${
                    optimizedSvg && failedPreview !== optimizedSvg
                      ? "bg-[#e4e6eb] bg-[conic-gradient(#c6cad3_25%,transparent_0_50%,#c6cad3_0_75%,transparent_0)] bg-size-[20px_20px]"
                      : ""
                  }`}
                >
                  {!optimizedSvg ? (
                    <p className="text-[0.8125rem] text-muted-foreground">Preview appears here</p>
                  ) : failedPreview === optimizedSvg ? (
                    <p role="status" className="text-center text-[0.8125rem] text-destructive">
                      This markup can't be displayed. Check that it is a complete &lt;svg&gt; element.
                    </p>
                  ) : (
                    <img
                      src={previewUrl(optimizedSvg)}
                      alt="Preview of the optimized SVG"
                      className="max-h-full max-w-full object-contain"
                      onError={() => setFailedPreview(optimizedSvg)}
                    />
                  )}
                </div>
              </Panel>
            )}
          </div>
        </div>
      </ToolPage>
    </>
  );
}

function ViewSwitch({
  value,
  onChange,
}: {
  value: "code" | "preview";
  onChange: (value: "code" | "preview") => void;
}) {
  return (
    <Segmented
      label="Output view"
      value={value}
      onChange={onChange}
      options={[
        { value: "preview", label: "Preview" },
        { value: "code", label: "Code" },
      ]}
    />
  );
}

function Summary({
  after,
  saved,
  error,
  pending,
}: {
  after: number;
  saved: number;
  error: string | null;
  pending: boolean;
}) {
  if (error) {
    return (
      <span role="status" className="text-destructive [overflow-wrap:anywhere]">
        {error}
      </span>
    );
  }
  if (pending && !after) return <>Optimizing…</>;
  if (!after) return <>Size savings appear here</>;
  return (
    <span className="tabular-nums">
      Optimized: {formatBytes(after)}
      {saved > 0 && <span className="text-success"> ({saved}% smaller)</span>}
    </span>
  );
}
