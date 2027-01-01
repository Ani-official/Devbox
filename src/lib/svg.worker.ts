import { optimize } from "svgo/browser";
import type { SvgResult } from "./svg";

function optimizeSvg(source: string): SvgResult {
  // Markup copied out of an HTML page often uses xlink: without declaring it.
  const svg =
    /\sxlink:/.test(source) && !/\sxmlns:xlink=/.test(source)
      ? source.replace(/<svg(?=[\s>])/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"')
      : source;

  // A sprite's symbols are used from other files, so here they only look unused.
  const isSprite = /<symbol[\s>]/.test(svg);
  try {
    const { data } = optimize(svg, {
      multipass: true,
      plugins: [
        {
          name: "preset-default",
          params: {
            overrides: isSprite
              ? { cleanupIds: false, removeHiddenElems: false, removeUselessDefs: false }
              : // Shortened ids would clash once two icons are inlined on one page.
                { cleanupIds: { minify: false } },
          },
        },
      ],
    });
    return { svg: data, error: null };
  } catch (error: unknown) {
    const { reason, line } = error as { reason?: string; line?: number };
    return { svg: "", error: reason ? `Line ${line}: ${reason.replace(/\.$/, "")}` : "This isn't valid SVG markup" };
  }
}

self.onmessage = ({ data }: MessageEvent<string>) => self.postMessage(optimizeSvg(data));
self.postMessage("ready");
