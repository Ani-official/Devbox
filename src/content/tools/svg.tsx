import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

export const svgContent: ToolContent = {
  body: (
    <>
      <h2>What it does to an Inkscape-style file</h2>
      <p>
        We wrote a 24-pixel tick icon the way Inkscape saves one, with its settings and metadata, and optimized it with the
        settings this page uses. Here is the heart of the original, shortened:
      </p>
      <pre>
        <code>{`<g inkscape:label="Layer 1" inkscape:groupmode="layer" id="layer1">
  <path
     style="fill:none;stroke:#17733a;stroke-width:2;…"
     d="M 4.9999998,12.500001 9.9999997,17.500002 19.000001,7.0000004"
     id="path111" />
</g>`}</code>
      </pre>
      <p>And the same path afterwards:</p>
      <pre>
        <code>{`<path d="m5 12.5 5 5L19 7" style="fill:none;stroke:#17733a;stroke-width:2;…"/>`}</code>
      </pre>
      <DataTable
        head={["", "Before", "After", "Saved"]}
        rows={[
          ["Inkscape icon", "947 B", "225 B", "76%"],
          ["The same, gzipped", "496 B", "180 B", "64%"],
          ["DevBox's own logo", "1,382 B", "1,378 B", "under 1%"],
        ]}
      />
      <p>
        The last row matters as much as the first. A file that is already clean has little left to remove, so a small
        percentage isn't a fault. Most servers also compress SVGs as they send them, which makes the gzipped row closer to
        what your visitors save.
      </p>

      <h2>What gets removed</h2>
      <p>
        This page runs{" "}
        <a href="https://svgo.dev" target="_blank" rel="noreferrer">SVGO</a>, the optimizer behind many build tools, in
        your browser.
      </p>
      <ul>
        <li>Editor data: Inkscape and Sketch settings, comments, the XML declaration.</li>
        <li>Anything that draws nothing: empty groups, hidden elements, unused gradients and ids.</li>
        <li>Groups that only wrap one thing, and attributes set to their default value.</li>
        <li>Long numbers: coordinates are rounded to three decimals and paths use the shortest commands.</li>
      </ul>

      <h2>What it keeps on purpose</h2>
      <ul>
        <li>
          <strong>Your titles and descriptions.</strong> Screen readers announce <code>{"<title>"}</code>, so yours stays.
        </li>
        <li>
          <strong>Icon sprites.</strong> If the file has <code>{"<symbol>"}</code> elements, they and their ids are left in
          place, because other files use them.
        </li>
        <li>
          <strong>The viewBox.</strong> Without it, an icon can't scale with its container.
        </li>
      </ul>

      <h2>Check these before you ship it</h2>
      <ul>
        <li>
          <strong>Ids used from outside.</strong> If your CSS or JavaScript looks up an id inside the SVG, make sure it
          survived. The optimizer only sees this one file.
        </li>
        <li>
          <strong>Very small viewBoxes.</strong> Three decimals is plenty at 24 units. In a 1-unit viewBox shown at 1,000
          pixels, it can move a point by half a pixel.
        </li>
        <li>
          <strong>Scripts.</strong> They are not removed, so this is not a security cleaner. The preview can't run them, but
          an SVG pasted into your own HTML can. Clean files from strangers with a sanitizer such as DOMPurify.
        </li>
      </ul>
      <p>
        The <Link to="/guides/svg-optimization">SVG guide</Link> covers when to paste an SVG into the page and when to link
        to it.
      </p>
    </>
  ),
  faqs: [
    {
      q: "Why do I get an “Unbound namespace prefix” error?",
      a: "The file uses a prefix such as sodipodi: without declaring it, often because only part of the file was copied. Copy everything from <svg to </svg>. A missing xlink declaration is added for you.",
    },
    {
      q: "My file is still big. What now?",
      a: "Search it for data:image. A photo embedded in an SVG can't be shrunk here. Thousands of path points are the other usual cause, and simplifying the shape in the drawing app helps more than any optimizer.",
    },
    {
      q: "Can I edit the result?",
      a: "Yes. Switch to Code and type. The preview, the copy button and the download all use your edited version until you change the input.",
    },
    {
      q: "Are my files uploaded?",
      a: "No. The optimizer is downloaded to your browser and runs there. Your markup is saved in this browser's local storage so it is still here after a reload.",
    },
  ],
  tools: [
    { label: "Color Converter", to: "/workspace/color-converter" },
    { label: "Base64 Encoder / Decoder", to: "/workspace/base64-tool" },
  ],
  guides: [
    { label: "Optimizing SVGs for the web", to: "/guides/svg-optimization" },
    { label: "How SVG rendering works", to: "/guides/svg-rendering-internals" },
  ],
};
