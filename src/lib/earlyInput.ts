type Field = HTMLInputElement | HTMLTextAreaElement;
type EarlyInput = { fields: Map<Field, string>; stop: () => void };

/**
 * Hands over what was typed before React took control of the page. An inline
 * script in index.html records it; without this, React resets those fields.
 */
export function replayEarlyInput() {
  const host = window as unknown as { __earlyInput?: EarlyInput };
  const early = host.__earlyInput;
  if (!early) return;
  delete host.__earlyInput;
  early.stop();

  early.fields.forEach((typed, field) => {
    if (!field.isConnected) return;
    const isColor = field.type === "color";
    const { selectionStart, selectionEnd } = field;
    const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    // React ignores an event if the value equals the last one it saw, so show it
    // a different value first, then set the real one behind its back.
    field.value = isColor ? (typed === "#000000" ? "#000001" : "#000000") : `${typed} `;
    Object.getOwnPropertyDescriptor(prototype, "value")?.set?.call(field, typed);
    field.dispatchEvent(new Event("input", { bubbles: true }));
    if (!isColor && document.activeElement === field) field.setSelectionRange(selectionStart, selectionEnd);
  });
}
