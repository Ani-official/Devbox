import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CONSENT_STORAGE_KEY, CONSENT_OPEN_EVENT } from "../lib/consent";

type GtagConsentParams = Record<string, "granted" | "denied">;
type Gtag = (command: "consent", action: "update", params: GtagConsentParams) => void;

function updateConsent(granted: boolean) {
  const state = granted ? "granted" : "denied";
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") {
    gtag("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  }
}

export default function ConsentBanner() {
  // Start hidden so the first client render matches the prerendered HTML
  // (no hydration mismatch); reveal after mount based on stored choice.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_STORAGE_KEY)) setVisible(true);
    } catch {
      /* localStorage unavailable — leave hidden */
    }
    const reopen = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      /* ignore */
    }
    updateConsent(granted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-[100] mb-[env(safe-area-inset-bottom)] rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg sm:right-auto sm:left-6 sm:bottom-6 sm:max-w-sm"
    >
      <p className="text-sm text-muted-foreground">
        DevBox uses cookies to show ads and understand traffic. You can accept or reject non-essential
        cookies. See our{" "}
        <Link to="/privacy-policy" className="text-link">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={() => choose(false)}>
          Reject
        </Button>
        <Button variant="outline" onClick={() => choose(true)}>
          Accept
        </Button>
      </div>
    </div>
  );
}
