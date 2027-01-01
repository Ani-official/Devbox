import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { tools } from "@/lib/tools";
import { cn } from "@/lib/utils";

/** Tool switcher: a sidebar on desktop, a swipeable strip on smaller screens. */
export default function WorkspaceNav() {
  const { pathname } = useLocation();
  const strip = useRef<HTMLDivElement>(null);

  // Keep the current tool visible in the strip without moving the page.
  useEffect(() => {
    const reveal = () => {
      const el = strip.current;
      const active = el?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!el || !active) return;
      el.scrollLeft = active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2;
    };
    reveal();
    // The web font changes label widths, so line it up again once it loads.
    document.fonts.ready.then(reveal);
  }, [pathname]);

  return (
    <nav aria-label="Tools" className="-mx-4 -mt-5 mb-8 border-b sm:-mx-6 md:-mt-7 lg:mx-0 lg:mt-0 lg:mb-0 lg:border-b-0">
      <div
        ref={strip}
        className="relative flex gap-1 overflow-x-auto overscroll-x-contain px-4 pb-3 [scrollbar-width:none] sm:px-6 lg:sticky lg:top-22 lg:flex-col lg:overflow-visible lg:p-0"
      >
        {tools.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex h-9 shrink-0 items-center gap-2.5 rounded-md px-3 text-sm whitespace-nowrap transition-colors pointer-coarse:h-11",
                isActive
                  ? "bg-brand-subtle font-medium text-brand"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )
            }
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
