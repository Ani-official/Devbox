import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Editor, { loader } from "@monaco-editor/react";
import type { BeforeMount, OnChange } from "@monaco-editor/react";
import { CopyButton } from "./CopyButton";
import Panel from "./Panel";

// Configure worker path
loader.config({ paths: { vs: "https://unpkg.com/monaco-editor@0.44.0/min/vs" } });

interface CodeEditorProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  language?: string;
  placeholder?: string;
  height?: number;
  /** Extra controls for the title bar, placed before the copy button. */
  actions?: ReactNode;
  footer?: ReactNode;
}

// Monaco cannot read CSS variables, so these mirror the tokens in index.css.
const defineThemes: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("devbox-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "string.key.json", foreground: "2347c5" },
      { token: "string.value.json", foreground: "17733a" },
      { token: "string", foreground: "17733a" },
      { token: "number", foreground: "a04a08" },
    ],
    colors: {
      "editor.background": "#ffffff",
      "editor.foreground": "#14161c",
      "editorLineNumber.foreground": "#9298a6",
      "editorLineNumber.activeForeground": "#5b6170",
      "editor.lineHighlightBorder": "#00000000",
      "editor.lineHighlightBackground": "#f6f7f9",
      "editorOverviewRuler.border": "#00000000",
      focusBorder: "#00000000",
    },
  });
  monaco.editor.defineTheme("devbox-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "string.key.json", foreground: "8fadff" },
      { token: "string.value.json", foreground: "6bd398" },
      { token: "string", foreground: "6bd398" },
      { token: "number", foreground: "f0b072" },
    ],
    colors: {
      "editor.background": "#13161d",
      "editor.foreground": "#e8eaf0",
      "editorLineNumber.foreground": "#5f6679",
      "editorLineNumber.activeForeground": "#9aa1b2",
      "editor.lineHighlightBorder": "#00000000",
      "editor.lineHighlightBackground": "#181c25",
      "editorOverviewRuler.border": "#00000000",
      focusBorder: "#00000000",
    },
  });
};

// Track the site's light/dark theme (the `.dark` class on <html>) so the editor
// theme matches the page instead of always rendering dark.
function useIsDark() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setIsDark(el.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return isDark;
}

export default function CodeEditor({
  label,
  value,
  onChange,
  readOnly = false,
  language = "json",
  placeholder,
  height = 320,
  actions,
  footer,
}: CodeEditorProps) {
  // Monaco relies on the DOM, so only render it after mount. During static
  // prerendering (and the first client render) we show a matching placeholder
  // to avoid touching `window`/`document` on the server and prevent layout shift.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = useIsDark();

  const handleEditorChange: OnChange = (val) => onChange?.(val || "");

  return (
    <Panel
      title={label}
      footer={footer}
      actions={
        <>
          {actions}
          <CopyButton value={value} label={label} />
        </>
      }
    >
      <div className="relative focus-within:shadow-[inset_0_2px_0_var(--ring)]" style={{ height }}>
        {mounted && (
          <Editor
            height={height}
            language={language}
            value={value}
            onChange={handleEditorChange}
            beforeMount={defineThemes}
            theme={isDark ? "devbox-dark" : "devbox-light"}
            loading={<span className="text-[0.8125rem] text-muted-foreground">Loading editor…</span>}
            options={{
              ariaLabel: label,
              readOnly,
              // Lets keyboard users tab through the page instead of getting stuck.
              tabFocusMode: readOnly,
              minimap: { enabled: false },
              scrollbar: {
                vertical: "auto",
                horizontal: "auto",
                alwaysConsumeMouseWheel: false,
                useShadows: false,
                verticalScrollbarSize: 10,
              },
              fontFamily: '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace',
              fontSize: 13,
              lineHeight: 21,
              lineNumbersMinChars: 3,
              lineDecorationsWidth: 12,
              folding: false,
              overviewRulerLanes: 0,
              hideCursorInOverviewRuler: true,
              renderLineHighlight: readOnly ? "none" : "line",
              renderLineHighlightOnlyWhenFocus: true,
              wordWrap: "on",
              padding: { top: 14, bottom: 14 },
              scrollBeyondLastLine: false,
            }}
          />
        )}
        {mounted && !value && placeholder && (
          <p className="pointer-events-none absolute top-3.5 right-4 left-9 font-mono text-[13px] leading-[21px] text-muted-foreground">
            {placeholder}
          </p>
        )}
      </div>
    </Panel>
  );
}
