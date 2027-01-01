import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Helmet } from "@/lib/helmet";
import PageMeta from "../../components/PageMeta";
import ToolPage from "../../components/ToolPage";
import { ShareButton } from "../../components/CopyButton";
import MatchText from "../../components/MatchText";
import Panel from "../../components/Panel";
import { MAX_HIGHLIGHTS } from "../../lib/regex";
import { useRegexMatches } from "../../lib/useRegexMatches";
import { shareUrl, useToolState } from "../../lib/useToolState";

export default function RegexTester() {
  const [pattern, setPattern] = useToolState("regex-pattern", "", "pattern");
  const [flags, setFlags] = useToolState("regex-flags", "g", "flags");
  const [text, setText] = useToolState("regex-text", "", "text");
  const { ranges, count, error, text: matchedText } = useRegexMatches(pattern, flags, text);

  const getUrl = () => shareUrl({ pattern, flags, text });

  const loadExample = () => {
    setPattern("[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+");
    setFlags("g");
    setText("Contact ada@example.com or grace.hopper@navy.mil.\nNot an email: hello@world");
  };

  return (
    <>
      <PageMeta canonicalPath="/workspace/regex-tester" />
      <Helmet>
        <title>Regex Tester & Debugger | DevBox</title>
        <meta
          name="description"
          content="Test and debug regular expressions online with live highlighting. Validate patterns, test flags, and instantly see matches."
        />
        <meta
          name="keywords"
          content="regex tester, regular expression tester, regex debugger, online regex tool"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Regex Tester & Debugger | DevBox" />
        <meta
          property="og:description"
          content="Free online regex tester with live highlighting. Test patterns and flags, debug regular expressions easily."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://devbox-gamma.vercel.app/workspace/regex-tester"
        />
        <meta
          property="og:image"
          content="https://devbox-gamma.vercel.app/preview-regex.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Regex Tester & Debugger | DevBox" />
        <meta
          name="twitter:description"
          content="Test and debug regular expressions online with live highlighting. Free tool for developers."
        />
        <meta
          name="twitter:image"
          content="https://devbox-gamma.vercel.app/preview-regex.png"
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Regex Tester",
            applicationCategory: "DeveloperTool",
            operatingSystem: "Web",
            description:
              "Online regex tester and debugger with live highlighting to test and debug regular expressions.",
            url: "https://devbox-gamma.vercel.app/workspace/regex-tester",
          })}
        </script>
      </Helmet>

      <ToolPage
        title="Regex Tester & Debugger"
        description="Enter a regular expression and test text to see live match highlighting. Debug patterns instantly without writing any code."
        actions={
          <>
            <Button variant="ghost" onClick={loadExample}>
              Try example
            </Button>
            <ShareButton getUrl={getUrl} />
          </>
        }
        docs={
          <>
            <h2>How to Use the Regex Tester</h2>
          <ol>
            <li>Enter your regular expression pattern in the <strong>Pattern</strong> field (without leading/trailing slashes).</li>
            <li>Set regex flags in the <strong>Flags</strong> field (e.g., <code>g</code> for global, <code>i</code> for case-insensitive).</li>
            <li>Paste or type your test text in the <strong>Test text</strong> area.</li>
            <li>Matches are highlighted in yellow in real time as you type.</li>
            <li>Click <strong>Copy link</strong> to copy a URL with your pattern, flags, and text pre-filled.</li>
          </ol>
          <h2>Regex Flags Explained</h2>
          <ul>
            <li><code>g</code> — <strong>Global</strong>: find all matches, not just the first one.</li>
            <li><code>i</code> — <strong>Case-insensitive</strong>: match uppercase and lowercase letters equally.</li>
            <li><code>m</code> — <strong>Multiline</strong>: <code>^</code> and <code>$</code> match start/end of each line, not just the whole string.</li>
            <li><code>s</code> — <strong>Dotall</strong>: makes <code>.</code> match newline characters too.</li>
            <li><code>u</code> — <strong>Unicode</strong>: enables full Unicode matching.</li>
          </ul>
          <h2>Common Regex Patterns</h2>
          <ul>
            <li>Email address: <code>[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{"{2,}"}</code></li>
            <li>URL: <code>https?:\/\/[\w\-]+(\.[\w\-]+)+([\w\-.,@?^=%&:/~+#]*)?</code></li>
            <li>IPv4 address: <code>(\d{"{1,3}"}\.){"{3}"}\d{"{1,3}"}</code></li>
            <li>Date (YYYY-MM-DD): <code>\d{"{4}"}-\d{"{2}"}-\d{"{2}"}</code></li>
            <li>Hex color code: <code>#([a-fA-F0-9]{"{6}"}|[a-fA-F0-9]{"{3}"})</code></li>
            <li>Phone number (US): <code>(\+1[\s\-]?)?\(?\d{"{3}"}\)?[\s\-]?\d{"{3}"}[\s\-]?\d{"{4}"}</code></li>
          </ul>
          <h2>Related Tools</h2>
          <ul>
            <li><Link to="/workspace/json-formatter">JSON Formatter</Link></li>
            <li><Link to="/workspace/curl-converter">cURL Converter</Link></li>
            <li><Link to="/workspace/jwt-decoder">JWT Decoder</Link></li>
          </ul>
          </>
        }
      >
        <div className="grid gap-4">
          <div>
            <div className="flex gap-3">
              <div className="min-w-0 flex-1">
                <Label htmlFor="regex-pattern">Pattern</Label>
                <Input
                  id="regex-pattern"
                  placeholder="Enter regex pattern"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoCorrect="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby="regex-error"
                  className="mt-2 font-mono"
                />
              </div>
              <div className="w-20 shrink-0 sm:w-28">
                <Label htmlFor="regex-flags">Flags</Label>
                <Input
                  id="regex-flags"
                  placeholder="g, i, m"
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoCorrect="off"
                  className="mt-2 font-mono"
                />
              </div>
            </div>
            {/* Always holds a line, so an error never pushes the panels down. */}
            <p
              id="regex-error"
              role="status"
              className={`mt-2 text-[0.8125rem] [overflow-wrap:anywhere] ${error ? "text-destructive" : "text-muted-foreground"}`}
            >
              {error ?? "JavaScript regex syntax"}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Panel title={<label htmlFor="regex-text">Test text</label>}>
              <Textarea
                id="regex-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text here"
                spellCheck={false}
                className="field-sizing-fixed block h-64 resize-none rounded-none border-0 p-4 font-mono leading-relaxed focus-visible:ring-2 focus-visible:ring-inset"
              />
            </Panel>
            <Panel
              title="Matches"
              actions={
                <span className="pr-2.5 text-[0.8125rem] text-muted-foreground tabular-nums" role="status">
                  {count.toLocaleString("en-US")} {count === 1 ? "match" : "matches"}
                  {ranges.length === MAX_HIGHLIGHTS && count > MAX_HIGHLIGHTS && ` (first ${MAX_HIGHLIGHTS.toLocaleString("en-US")} shown)`}
                </span>
              }
            >
              <div className="h-64 overflow-auto p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
                {matchedText ? (
                  <MatchText text={matchedText} ranges={ranges} />
                ) : (
                  <span className="text-muted-foreground">Matches are highlighted here</span>
                )}
              </div>
            </Panel>
          </div>
        </div>
      </ToolPage>
    </>
  );
}
