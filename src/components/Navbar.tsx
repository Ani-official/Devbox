import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

const links = [
  { label: "Tools", to: "/workspace/json-formatter", section: "/workspace" },
  { label: "Guides", to: "/guides", section: "/guides" },
  { label: "About", to: "/about", section: "/about" },
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0c0e13" : "#fafafb");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage unavailable: the theme still applies for this visit */
  }
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navLinks = (className: string) =>
    links.map((link) => {
      const active = pathname.startsWith(link.section);
      return (
        <NavLink
          key={link.to}
          to={link.to}
          className={cn(
            "flex items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent",
            active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            className
          )}
          aria-current={active ? "page" : undefined}
        >
          {link.label}
        </NavLink>
      );
    });

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="container-page flex h-14 items-center justify-between gap-2">
        <Link to="/" className="flex h-11 items-center gap-2 text-[1.0625rem] font-semibold tracking-tight">
          <Logo className="h-6 w-auto text-brand" />
          DevBox
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
            {navLinks("h-9")}
          </nav>
          {/* Both icons render and CSS picks one, so there is no flash on load. */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            <Moon className="dark:hidden" />
            <Sun className="hidden dark:block" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="-mr-2 sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b bg-background px-1 pt-1 pb-3 shadow-lg sm:hidden"
        >
          {navLinks("h-12 text-base")}
        </nav>
      )}
    </header>
  );
}
