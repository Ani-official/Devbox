# DevBox

Free developer tools that run in your browser. No account, and what you type is never uploaded.

**[Open DevBox](https://devbox-gamma.vercel.app)**

![DevBox home page](docs/screenshot.png)

## Tools

| Tool | What it does |
| --- | --- |
| [JSON Formatter](https://devbox-gamma.vercel.app/workspace/json-formatter) | Formats and checks JSON without changing long numbers |
| [JWT Decoder](https://devbox-gamma.vercel.app/workspace/jwt-decoder) | Shows a token's header, payload and signature |
| [Regex Tester](https://devbox-gamma.vercel.app/workspace/regex-tester) | Highlights matches as you type and stops runaway patterns |
| [cURL Converter](https://devbox-gamma.vercel.app/workspace/curl-converter) | Turns cURL commands into `fetch` or Axios code |
| [JSON ⇄ YAML](https://devbox-gamma.vercel.app/workspace/json-yaml-converter) | Converts both ways and keeps every digit |
| [Base64 Tool](https://devbox-gamma.vercel.app/workspace/base64-tool) | Encodes and decodes text, including accents and emoji |
| [Color Converter](https://devbox-gamma.vercel.app/workspace/color-converter) | Converts HEX to RGB and HSL |
| [SVG Optimizer](https://devbox-gamma.vercel.app/workspace/svg-optimizer) | Shrinks SVG files with SVGO and previews the result |

There are also [18 guides](https://devbox-gamma.vercel.app/guides) on the formats behind the tools.

## Details worth a look

- **Exact numbers.** JavaScript rounds integers above 9,007,199,254,740,991. The JSON, YAML and JWT tools carry numbers as text instead ([exactNumbers.ts](src/lib/exactNumbers.ts), [json.ts](src/lib/json.ts)).
- **Regex that can't freeze the page.** Patterns run in a Web Worker, which is ended after one second ([latestWorker.ts](src/lib/latestWorker.ts)).
- **Private share links.** Shared input goes after the `#` in the address, a part browsers don't send to the server ([useToolState.ts](src/lib/useToolState.ts)).
- **Static pages.** Every route is rendered to HTML at build time. Text typed before the app finishes loading is kept ([earlyInput.ts](src/lib/earlyInput.ts)).

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, vite-react-ssg, Monaco Editor and SVGO. Hosted on Vercel.

## Run it locally

```bash
git clone https://github.com/Ani-official/Devbox.git
cd Devbox
npm install --legacy-peer-deps
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run lint` | Runs ESLint |

## Adding a guide

Each guide needs a page in `src/routes/guides/`, a route in `src/routes.tsx`, entries in `GuidesIndex.tsx` and `public/sitemap.xml`, and a 1200 × 630 sharing image at `public/previews/<guide-address>.png`.

## Ads

`src/components/AdSlot.tsx` holds a fixed space for each ad, so pages never move when one loads. Slots stay hidden until their ad unit ids are set at build time:

| Variable | Where the ad appears |
| --- | --- |
| `VITE_ADSENSE_SLOT_TOOL` | Tool pages, between the tool and its documentation |
| `VITE_ADSENSE_SLOT_GUIDE` | Guides, after the article |

1. In AdSense, create two display ad units (Ads > By ad unit) and copy each `data-ad-slot` number.
2. Add both variables to the hosting project's environment and redeploy.
3. In AdSense, turn off in-page Auto ads for the site. Auto ads insert themselves anywhere in the page, and no reserved space can prevent the jump they cause.

## License

[MIT](LICENSE)
