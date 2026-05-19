"use client";

import { ASSETS, BUSINESS, NAV_LINKS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Calendar, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MobileNav() {
  return (
    <motion.nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-metallic-400/15 bg-charcoal-950/95 backdrop-blur-lg md:hidden"
      aria-label="Mobile quick actions"
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
    >
      <div className="flex items-center gap-2 px-3 py-2 pb-safe">
        <Link
          href="#"
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label={`${BUSINESS.name} — home`}
        >
          <Image
            src={ASSETS.logo}
            alt=""
            width={80}
            height={80}
            className="h-8 w-auto object-contain"
          />
        </Link>

        <a
          href={BUSINESS.phoneHref}
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-safety-orange py-3 font-sans text-sm font-bold tracking-wide text-charcoal-950 shadow-glow active:scale-[0.98]"
        >
          <Phone className="h-5 w-5 shrink-0" aria-hidden />
          <span className="truncate">Call Shop Now</span>
        </a>

        <a
          href="#book"
          className="flex shrink-0 items-center justify-center rounded-xl border border-metallic-400/30 bg-charcoal-800 px-3.5 py-3 text-metallic-100 active:scale-[0.98]"
          aria-label="Book appointment"
        >
          <Calendar className="h-5 w-5" aria-hidden />
        </a>

        <div className="hidden min-[400px]:flex gap-0.5">
          {NAV_LINKS.slice(0, 1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-3 font-sans text-xs font-medium tracking-wide text-metallic-300 transition hover:text-safety-orange"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
