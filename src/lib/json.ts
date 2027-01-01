/**
 * Indents JSON without rewriting its values. Going through JSON.parse and
 * stringify would round large numbers (12345678901234567890 becomes ...67000).
 * Expects valid JSON.
 */
export function formatJson(source: string, indent = "  ") {
  const tokens = source.match(/"(?:[^"\\]|\\.)*"|[{}[\]:,]|[^\s{}[\]:,"]+/g) ?? [];
  let depth = 0;
  let out = "";
  const newline = () => "\n" + indent.repeat(depth);

  tokens.forEach((token, index) => {
    if (token === "{" || token === "[") {
      out += token;
      depth += 1;
      const next = tokens[index + 1];
      if (next !== "}" && next !== "]") out += newline();
    } else if (token === "}" || token === "]") {
      depth -= 1;
      const previous = tokens[index - 1];
      if (previous !== "{" && previous !== "[") out += newline();
      out += token;
    } else if (token === ",") {
      out += token + newline();
    } else if (token === ":") {
      out += ": ";
    } else {
      out += token;
    }
  });
  return out;
}
