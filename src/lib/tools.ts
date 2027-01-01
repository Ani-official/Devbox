import {
  ArrowLeftRight,
  Binary,
  Braces,
  KeyRound,
  Palette,
  PenTool,
  Regex,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Tool = {
  name: string;
  desc: string;
  path: string;
  icon: LucideIcon;
};

/** Single source for tool names, order and icons (home grid, workspace nav, footer). */
export const tools: Tool[] = [
  {
    name: "JSON Formatter",
    desc: "Format, validate, and beautify JSON instantly.",
    path: "/workspace/json-formatter",
    icon: Braces,
  },
  {
    name: "JWT Decoder",
    desc: "Decode and inspect JSON Web Token claims.",
    path: "/workspace/jwt-decoder",
    icon: KeyRound,
  },
  {
    name: "Regex Tester",
    desc: "See matches highlighted as you type a pattern.",
    path: "/workspace/regex-tester",
    icon: Regex,
  },
  {
    name: "cURL Converter",
    desc: "Turn cURL commands into Fetch or Axios code.",
    path: "/workspace/curl-converter",
    icon: Terminal,
  },
  {
    name: "JSON ⇄ YAML",
    desc: "Convert config and data in either direction.",
    path: "/workspace/json-yaml-converter",
    icon: ArrowLeftRight,
  },
  {
    name: "Base64 Tool",
    desc: "Encode and decode Base64 strings.",
    path: "/workspace/base64-tool",
    icon: Binary,
  },
  {
    name: "Color Converter",
    desc: "Switch between HEX, RGB, and HSL.",
    path: "/workspace/color-converter",
    icon: Palette,
  },
  {
    name: "SVG Optimizer",
    desc: "Minify SVG markup and preview the result.",
    path: "/workspace/svg-optimizer",
    icon: PenTool,
  },
];
