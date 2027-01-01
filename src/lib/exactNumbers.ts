import yaml from "js-yaml";

/**
 * JavaScript numbers hold about 16 digits, so parsing 12345678901234567890 and
 * printing it again changes it. Here every number travels as its original text.
 */
class ExactNumber {
  /** Always a valid JSON number. */
  readonly source: string;
  constructor(source: string) {
    this.source = source;
  }
  // js-yaml only calls toString on map keys whose class has its own tag.
  get [Symbol.toStringTag]() {
    return "ExactNumber";
  }
  toString() {
    return this.source;
  }
  toJSON() {
    return MARK + this.source;
  }
}

// A NUL-prefixed marker cannot be typed into either format by accident.
const MARK = "\u0000number:";
const MARKED_IN_JSON = /"\\u0000number:([^"]*)"/g;

/** YAML allows 0x1F, 0o17, +5, 1_000, .5 and 5. where JSON does not. */
function yamlIntToJson(source: string) {
  const text = source.replace(/_/g, "");
  const negative = text.startsWith("-");
  const digits = BigInt(text.replace(/^[-+]/, "")).toString();
  return negative && digits !== "0" ? `-${digits}` : digits;
}

function yamlFloatToJson(source: string) {
  const match = /^([-+]?)(\d*)(?:\.(\d*))?([eE][-+]?\d+)?$/.exec(source.replace(/_/g, ""));
  if (!match) return null; // .inf and .nan, which JSON cannot express
  const [, sign, whole, fraction, exponent = ""] = match;
  const integer = whole.replace(/^0+(?=\d)/, "") || "0";
  return `${sign === "-" ? "-" : ""}${integer}${fraction ? `.${fraction}` : ""}${exponent}`;
}

/** YAML 1.1 parsers read 1e5 as text; they need the dot and the exponent sign. */
function jsonNumberToYaml(source: string) {
  const match = /^([^eE]+)[eE]([-+]?)(\d+)$/.exec(source);
  if (!match) return source;
  const [, mantissa, sign, power] = match;
  return `${mantissa.includes(".") ? mantissa : `${mantissa}.0`}e${sign || "+"}${power}`;
}

// js-yaml exports its built-in types, but its type definitions leave them out.
const { types } = yaml as unknown as { types: Record<"int" | "float", yaml.Type> };

const schema = yaml.DEFAULT_SCHEMA.extend({
  implicit: [
    new yaml.Type("tag:yaml.org,2002:int", {
      kind: "scalar",
      resolve: types.int.resolve,
      construct: (source: string) => new ExactNumber(yamlIntToJson(source)),
      instanceOf: ExactNumber,
      represent: (value) => jsonNumberToYaml((value as ExactNumber).source),
    }),
    new yaml.Type("tag:yaml.org,2002:float", {
      kind: "scalar",
      resolve: types.float.resolve,
      construct: (source: string) => {
        const json = yamlFloatToJson(source);
        return json === null ? null : new ExactNumber(json);
      },
    }),
  ],
});

export function jsonToYaml(source: string) {
  JSON.parse(source); // reports errors at positions in the user's own text
  const marked = source.replace(
    /"[^"\\]*(?:\\.[^"\\]*)*"|-?\d[\d.eE+-]*/g,
    (token) => (token.startsWith('"') ? token : `"\\u0000number:${token}"`)
  );
  const value: unknown = JSON.parse(marked, (_key, item: unknown) =>
    typeof item === "string" && item.startsWith(MARK) ? new ExactNumber(item.slice(MARK.length)) : item
  );
  // JSON has no shared references, and looking for them is very slow on large input.
  return yaml.dump(value, { schema, noRefs: true });
}

export function yamlToJson(source: string) {
  const json = JSON.stringify(yaml.load(source, { schema }) ?? null, null, 2);
  return json.replace(MARKED_IN_JSON, "$1");
}
