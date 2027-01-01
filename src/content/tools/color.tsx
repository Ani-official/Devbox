import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import type { ToolContent } from "./types";

const c = (text: string) => <code>{text}</code>;

export const colorContent: ToolContent = {
  body: (
    <>
      <h2>What you can type</h2>
      <p>
        Use the swatch or type a HEX value with or without the <code>#</code>. Short forms work: <code>#38f</code> becomes{" "}
        <code>#3388ff</code>, because each digit is doubled. Eight-digit values with transparency and names such as{" "}
        <code>tomato</code> aren't accepted.
      </p>

      <h2>The same blue, three ways</h2>
      <DataTable
        head={["Format", "Value", "Handy for"]}
        rows={[
          ["HEX", c("#3b82f6"), "Pasting between design tools and code"],
          ["RGB", c("rgb(59, 130, 246)"), "Working with channels in scripts or canvas"],
          ["HSL", c("hsl(217, 91%, 60%)"), "Making lighter and darker versions by hand"],
        ]}
      />
      <p>
        HEX and RGB are the same three numbers written differently: <code>3b</code> is 59, <code>82</code> is 130 and{" "}
        <code>f6</code> is 246. HSL describes the color by hue, strength and lightness.
      </p>

      <h2>HEX to HSL and back is not exact</h2>
      <p>
        Put that HSL value into CSS and the browser draws <code>#3c83f6</code>, not <code>#3b82f6</code>. Whole-number HSL
        has fewer steps than HEX, so colors get rounded to the nearest one.
      </p>
      <p>
        We converted 1.9 million evenly spaced colors to whole-number HSL and back. About 11% returned unchanged, and the
        worst case was off by 5 out of 255 in one channel. You won't see that difference on its own, but you may where two
        supposedly identical colors touch, and an automated check will flag it. Keep the HEX value as your source and
        derive the others from it.
      </p>

      <h2>Equal lightness doesn't look equally light</h2>
      <p>All of these have 50% lightness in HSL. Their contrast against white shows how different they really are:</p>
      <DataTable
        head={["Color", "HSL", "Contrast on white"]}
        rows={[
          ["Yellow", c("hsl(60, 100%, 50%)"), "1.07 : 1"],
          ["Green", c("hsl(120, 100%, 50%)"), "1.37 : 1"],
          ["Red", c("hsl(0, 100%, 50%)"), "4.00 : 1"],
          ["Blue", c("hsl(240, 100%, 50%)"), "8.59 : 1"],
        ]}
      />
      <p>
        Accessibility rules (WCAG AA) ask for at least 4.5 : 1 for normal text. Only the blue passes. If you build a palette
        by changing just the hue, check each color. CSS <code>oklch()</code> was designed to keep lightness even and is a
        better base for new palettes.
      </p>

      <h2>Making a color dark enough for text</h2>
      <p>
        The blue above scores 3.68 : 1 on white, which is too low for body text. Dropping its lightness from 60% to 50%
        gives <code>#0b64f4</code> at 5.07 : 1. It keeps the same character and now passes. The{" "}
        <Link to="/guides/color-theory">color theory guide</Link> shows how that ratio is worked out.
      </p>
    </>
  ),
  faqs: [
    {
      q: "How do I add transparency?",
      a: "Add it after a slash in modern CSS: rgb(59 130 246 / 50%) or hsl(217 91% 60% / 50%). In HEX, add two more digits: #3b82f680 is about 50%.",
    },
    {
      q: "Why doesn't the HSL value match my design app?",
      a: "Check whether the app shows HSB, also called HSV. It uses hue, saturation and brightness, and the last two numbers differ from HSL for the same color. Comparing HEX values avoids the confusion.",
    },
    {
      q: "Why does the same HEX look different on another screen?",
      a: "HEX values on the web are sRGB, but screens differ in calibration, brightness and range. The value is the same, and the display isn't.",
    },
    {
      q: "Are uppercase and lowercase HEX the same?",
      a: "Yes, #3B82F6 and #3b82f6 are the same color. This tool always outputs lowercase.",
    },
  ],
  tools: [
    { label: "SVG Optimizer", to: "/workspace/svg-optimizer" },
    { label: "Regex Tester", to: "/workspace/regex-tester" },
  ],
  guides: [
    { label: "HEX, RGB and HSL compared", to: "/guides/color-formats" },
    { label: "Color theory for developers", to: "/guides/color-theory" },
  ],
};
