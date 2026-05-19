import NavbarBrand from "@/components/NavbarBrand";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { Phone } from "lucide-react";

/** Server-rendered header — no client JS required for first paint. */
export default function HeaderShell() {
  return (
    <header
      id="site-header"
      className="fixed inset-x-0 top-0 z-50 bg-transparent transition-all duration-300"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4">
        <a
          href="#"
          className="group min-w-0 shrink transition-opacity hover:opacity-90"
          aria-label={`${BUSINESS.name} — home`}
        >
          <NavbarBrand priority />
        </a>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium tracking-wide text-metallic-200 transition-colors hover:text-safety-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={BUSINESS.phoneHref}
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-safety-orange px-4 py-2.5 font-sans text-sm font-bold tracking-wide text-charcoal-950 shadow-glow transition hover:bg-safety-orange-dim md:inline-flex"
        >
          <Phone className="h-4 w-4" aria-hidden />
          {BUSINESS.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
