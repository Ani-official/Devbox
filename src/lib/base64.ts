/** UTF-8 safe Base64. Plain btoa/atob fail on or garble anything beyond Latin-1. */
export function encodeBase64(text: string) {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** Decodes Base64 or Base64URL to text. Throws if it is not Base64 or not UTF-8. */
export function decodeBase64(value: string) {
  const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
