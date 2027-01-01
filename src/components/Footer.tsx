import { Link } from "react-router-dom";
import { openConsentSettings } from "../lib/consent";
import Logo from "./Logo";

const links = [
  { label: "About", to: "/about" },
  { label: "Editorial Policy", to: "/editorial-policy" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms", to: "/terms" },
  { label: "Contact", to: "/contact" },
];

const linkClass =
  "inline-flex items-center text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-11";

export default function Footer() {
  return (
    <footer className="mt-16 border-t text-sm">
      <div className="container-page flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <Logo className="h-4.5 w-auto text-brand" />
            DevBox
          </div>
          <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">
            Browser-based tools and guides for developers. © {new Date().getFullYear()}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 pointer-coarse:gap-y-0">
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={openConsentSettings} className={linkClass}>
              Cookie preferences
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
