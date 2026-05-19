"use client";

import NavbarBrand from "@/components/NavbarBrand";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-metallic-400/10 bg-charcoal-950/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <motion.div
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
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
      </motion.div>
    </header>
  );
}
