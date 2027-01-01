import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Helmet } from "@/lib/helmet";
import { useToolState } from "@/lib/useToolState";
import { CopyButton } from "../../components/CopyButton";
import PageMeta from "../../components/PageMeta";
import Panel from "../../components/Panel";
import ToolPage from "../../components/ToolPage";

function hexToRgb(hex: string) {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex: string) {
  const bigint = parseInt(hex.slice(1), 16);
  let r = (bigint >> 16) & 255;
  let g = (bigint >> 8) & 255;
  let b = bigint & 255;

  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0,
    s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(
    l * 100
  )}%)`;
}

/** Accepts #rgb, rgb, #rrggbb or rrggbb and returns #rrggbb, or null if invalid. */
function normalizeHex(value: string) {
  const hex = value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(hex)) return `#${[...hex].map((c) => c + c).join("")}`.toLowerCase();
  return /^[0-9a-f]{6}$/i.test(hex) ? `#${hex}`.toLowerCase() : null;
}

export default function ColorConverter() {
  const [color, setColor] = useToolState("color-converter", "#ff0000");
  const hex = normalizeHex(color);

  const values = [
    { label: "HEX", value: hex ?? "" },
    { label: "RGB", value: hex ? hexToRgb(hex) : "" },
    { label: "HSL", value: hex ? hexToHsl(hex) : "" },
  ];

  return (
    <>
      <PageMeta canonicalPath="/workspace/color-converter" />
      <Helmet>
        <title>Color Converter | DevBox</title>
        <meta
          name="description"
          content="Convert colors between HEX, RGB, HSL, and other formats instantly. Free online tool for designers and developers."
        />
        <meta
          name="keywords"
          content="color converter, HEX to RGB, RGB to HSL, online color tool, color formats"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Color Converter | DevBox" />
        <meta
          property="og:description"
          content="Online tool to convert colors between HEX, RGB, HSL, and more."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/color-converter"
        />
        <meta
          property="og:image"
          content="https://devbox-gamma.vercel.app/preview-color.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Color Converter | DevBox" />
        <meta
          name="twitter:description"
          content="Convert colors easily online. HEX, RGB, HSL, and more."
        />
        <meta
          name="twitter:image"
          content="https://devbox-gamma.vercel.app/preview-color.png"
        />

      </Helmet>

      <ToolPage
        title="Color Converter"
        description={
          <>
            Quickly convert between <strong>HEX</strong>, <strong>RGB</strong>, and <strong>HSL</strong> color formats.
          </>
        }
        docs={
          <>
            <h2>How to Use the Color Converter</h2>
          <ol>
            <li>Click the color swatch or type a HEX color value directly into the input field.</li>
            <li>The tool instantly shows the equivalent <strong>HEX</strong>, <strong>RGB</strong>, and <strong>HSL</strong> values.</li>
            <li>Click the <strong>Copy</strong> icon next to any format to copy that value to your clipboard.</li>
          </ol>
          <h2>Color Format Comparison</h2>
          <ul>
            <li>
              <strong>HEX</strong> — A 6-digit hexadecimal representation used widely in HTML and CSS.
              Example: <code>#3b82f6</code>
            </li>
            <li>
              <strong>RGB</strong> — Specifies red, green, and blue channel intensities from 0 to 255.
              Example: <code>rgb(59, 130, 246)</code>
            </li>
            <li>
              <strong>HSL</strong> — Hue (0–360°), Saturation (0–100%), and Lightness (0–100%). More
              intuitive for designers when adjusting shades and tints.
              Example: <code>hsl(217, 91%, 60%)</code>
            </li>
          </ul>
          <h2>When to Use Each Format</h2>
          <ul>
            <li>Use <strong>HEX</strong> for static design assets and when copy-pasting between design tools and code.</li>
            <li>Use <strong>RGB</strong> when you need to manipulate color channels programmatically or apply opacity with <code>rgba()</code>.</li>
            <li>Use <strong>HSL</strong> when building color palettes or theming systems — it's easier to create lighter/darker variants by adjusting lightness.</li>
          </ul>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/svg-optimizer">SVG Optimizer</Link></li>
            <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
            <li><Link to="/workspace/base64-tool">Base64 Encoder / Decoder</Link></li>
          </ul>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Panel title="Color">
            <div className="p-4">
              {/* The swatch is the native picker, so clicking it opens the color dialog. */}
              <input
                type="color"
                value={hex ?? "#000000"}
                onChange={(e) => setColor(e.target.value)}
                className={`block h-36 w-full ${hex ? "" : "opacity-20"} cursor-pointer appearance-none overflow-hidden rounded-md border-0 bg-transparent p-0 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border [&::-webkit-color-swatch]:border-border [&::-webkit-color-swatch-wrapper]:p-0`}
                aria-label="Color picker"
                title="Pick a color"
              />
              <Label htmlFor="hex-input" className="mt-4">
                HEX value
              </Label>
              <Input
                id="hex-input"
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="#RRGGBB"
                spellCheck={false}
                autoCapitalize="none"
                autoCorrect="off"
                className="mt-2 font-mono"
                aria-invalid={!hex}
                aria-describedby="hex-help"
              />
              <p id="hex-help" className={hex ? "mt-2 text-[0.8125rem] text-muted-foreground" : "mt-2 text-[0.8125rem] text-destructive"}>
                {hex ? "Click the swatch to pick a color." : "Enter 3 or 6 hex digits, like #3b82f6."}
              </p>
            </div>
          </Panel>

          <Panel title="Converted values">
            <dl className="divide-y">
              {values.map(({ label, value }) => (
                <div key={label} className="flex min-h-16 items-center gap-4 py-2 pr-2 pl-4">
                  <dt className="w-10 text-[0.8125rem] text-muted-foreground">{label}</dt>
                  <dd className="min-w-0 flex-1 truncate font-mono text-sm">{value || "–"}</dd>
                  <CopyButton value={value} label={`${label} value`} />
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </ToolPage>
    </>
  );
}
