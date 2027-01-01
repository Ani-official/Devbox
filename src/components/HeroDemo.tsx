import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatJson } from "@/lib/json";
import { useRegexMatches } from "@/lib/useRegexMatches";
import MatchText from "./MatchText";
import Segmented from "./Segmented";

type Demo = "json" | "regex" | "curl";

const demos: Record<Demo, { caption: string; link: string; cta: string }> = {
  json: {
    caption: "Paste messy JSON and get clean, readable output.",
    link: "/workspace/json-formatter",
    cta: "Open JSON Formatter",
  },
  regex: {
    caption: "Edit the pattern and watch the matches change.",
    link: "/workspace/regex-tester",
    cta: "Open Regex Tester",
  },
  curl: {
    caption: "Turn API examples into code you can paste.",
    link: "/workspace/curl-converter",
    cta: "Open cURL Converter",
  },
};

const MESSY_JSON = `{"name":"DevBox","env":"prod","logging":true,"tools":["json","regex","curl"],"limit":8}`;
const REGEX_SAMPLE = "Emails: test@mail.com, hello@dev.io, not-an-email, contact@company.co.uk\nPhone: +1-555-1234";
const CURL = `curl -X POST https://api.example.com/login \\
  -H "Content-Type: application/json" \\
  -d '{"username":"dev"}'`;
const FETCH = `fetch("https://api.example.com/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: "dev" }),
})`;

/** A working sample of the tools, not a picture of them. */
export default function HeroDemo() {
  const [demo, setDemo] = useState<Demo>("json");
  const { caption, link, cta } = demos[demo];

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-16px_rgb(0_0_0/0.14)]">
      <div className="border-b p-2.5">
        <Segmented<Demo>
          label="Choose a demo"
          value={demo}
          onChange={setDemo}
          options={[
            { value: "json", label: "JSON" },
            { value: "regex", label: "Regex" },
            { value: "curl", label: "cURL" },
          ]}
        />
      </div>

      {/* Fixed height, so switching demos never moves the page. */}
      <div className="flex h-96 flex-col">
        {demo === "json" && <JsonDemo />}
        {demo === "regex" && <RegexDemo />}
        {demo === "curl" && (
          <>
            <Code className="border-b text-muted-foreground">{CURL}</Code>
            <Code className="flex-1">{colorize(FETCH)}</Code>
          </>
        )}
      </div>

      <div className="flex flex-col gap-1 border-t px-4 py-3 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="text-muted-foreground">{caption}</p>
        <Link
          to={link}
          className="inline-flex shrink-0 items-center gap-1.5 font-medium text-brand underline-offset-4 hover:underline pointer-coarse:min-h-11"
        >
          {cta}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function JsonDemo() {
  const [input, setInput] = useState(MESSY_JSON);
  const { output, error } = useMemo(() => {
    try {
      JSON.parse(input);
      return { output: formatJson(input), error: null };
    } catch (error: unknown) {
      return { output: "", error: error instanceof Error ? error.message : "Invalid JSON" };
    }
  }, [input]);

  return (
    <>
      <Textarea
        aria-label="JSON to format"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        className="field-sizing-fixed h-24 shrink-0 resize-none rounded-none border-0 border-b border-b-border p-4 font-mono leading-relaxed break-all text-muted-foreground focus-visible:ring-2 focus-visible:ring-inset pointer-fine:text-[0.8125rem]"
      />
      {error ? (
        <p className="p-4 font-mono text-[0.8125rem] leading-relaxed text-destructive [overflow-wrap:anywhere]">{error}</p>
      ) : (
        <Code className="flex-1">{colorize(output)}</Code>
      )}
    </>
  );
}

function RegexDemo() {
  const [pattern, setPattern] = useState("[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+");
  const { ranges, count, error } = useRegexMatches(pattern, "g", REGEX_SAMPLE);

  return (
    <>
      <div className="border-b p-4">
        <Input
          aria-label="Regex pattern"
          value={pattern}
          onChange={(event) => setPattern(event.target.value)}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          aria-invalid={Boolean(error)}
          className="font-mono"
        />
        <p
          role="status"
          className={`mt-2 truncate text-[0.8125rem] tabular-nums ${error ? "text-destructive" : "text-muted-foreground"}`}
        >
          {error ?? `${count} ${count === 1 ? "match" : "matches"}`}
        </p>
      </div>
      <p className="flex-1 overflow-auto p-4 font-mono text-[0.8125rem] leading-loose whitespace-pre-wrap [overflow-wrap:anywhere]">
        <MatchText text={REGEX_SAMPLE} ranges={ranges} />
      </p>
    </>
  );
}

function Code({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <pre tabIndex={0} className={`min-h-0 overflow-auto p-4 font-mono text-[0.8125rem] leading-relaxed -outline-offset-2 ${className}`}>
      <code>{children}</code>
    </pre>
  );
}

/** Just enough highlighting for the short snippets above: keys, strings, literals. */
function colorize(code: string): ReactNode[] {
  return code.split(/("(?:[^"\\]|\\.)*"(?:\s*:)?|\b(?:true|false|null|\d+(?:\.\d+)?)\b)/g).map((part, index) => {
    if (index % 2 === 0) return part;
    const color = part.endsWith(":")
      ? "text-code-key"
      : part.startsWith('"')
        ? "text-code-string"
        : "text-code-number";
    return (
      <span key={index} className={color}>
        {part}
      </span>
    );
  });
}
