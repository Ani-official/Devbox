import { useState, useEffect } from "react";

/**
 * Builds a link that carries tool input after the `#`. Browsers never send that
 * part to a server, so shared input stays private and has no server length limit.
 */
export function shareUrl(params: Record<string, string>) {
  const pairs = Object.entries(params).map(([key, value]) => `${key}=${encodeURIComponent(value)}`);
  return `${window.location.origin}${window.location.pathname}#${pairs.join("&")}`;
}

/** Takes a shared value out of the address, so a later reload keeps the user's own edits. */
function takeFromUrl(param: string) {
  const url = new URL(window.location.href);
  const hash = new URLSearchParams(url.hash.slice(1));
  // Links shared before the switch to `#` used the query string.
  const value = hash.get(param) ?? url.searchParams.get(param);
  if (value === null) return null;
  hash.delete(param);
  url.searchParams.delete(param);
  url.hash = hash.toString();
  window.history.replaceState(window.history.state, "", url);
  return value;
}

/**
 * Custom hook for tools: syncs state with localStorage and an optional URL query param.
 * A value in the URL wins over the saved one, so opening a shared link always shows it.
 * @param key localStorage key
 * @param initialValue default value
 * @param urlParam optional URL query parameter name
 */
export function useToolState(
  key: string,
  initialValue: string,
  urlParam?: string
) {
  // Start from the default so the first client render matches the prerendered
  // HTML; the saved or shared value is read right after mount.
  const [value, setValue] = useState<string>(initialValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const fromUrl = urlParam ? takeFromUrl(urlParam) : null;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
      /* storage unavailable: use the default */
    }
    const next = fromUrl || saved;
    if (next) setValue(next);
    setLoaded(true);

    // Pasting another shared link into this tab only changes the hash.
    if (!urlParam) return;
    const onHashChange = () => {
      const shared = takeFromUrl(urlParam);
      if (shared) setValue(shared);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [key, urlParam]);

  // Persist changes, but never before the saved value has been read.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, value);
    } catch {
      return;
    }
  }, [value, key, loaded]);

  const getShareableUrl = () => (urlParam ? shareUrl({ [urlParam]: value }) : "");

  return [value, setValue, getShareableUrl] as const;
}
