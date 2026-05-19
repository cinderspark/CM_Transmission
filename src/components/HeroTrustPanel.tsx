"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Star } from "lucide-react";

const TRUST_BADGES = [
  {
    icon: Star,
    title: "4.9★ Google Reviews",
    subtitle: "Trusted by Irving drivers",
  },
  {
    icon: ShieldCheck,
    title: "24-Month Warranty",
    subtitle: "Work we stand behind",
  },
  {
    icon: Award,
    title: "ASE Certified Techs",
    subtitle: "Factory-grade diagnostics",
  },
] as const;

interface HeroTrustPanelProps {
  burnout: boolean;
}

export default function HeroTrustPanel({ burnout }: HeroTrustPanelProps) {
  return (
    <aside
      className="relative mt-10 hidden w-full max-w-md flex-col md:mt-0 md:flex md:flex-1 md:items-stretch"
      aria-label="Shop credentials"
    >
      <div className="relative overflow-hidden rounded-2xl border border-metallic-400/15 bg-charcoal-900/70 p-8 shadow-2xl backdrop-blur-md">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-safety-orange/15 blur-3xl"
          aria-hidden
        />
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-safety-orange">
          Why CM Transmission
        </p>
        <ul className="mt-6 space-y-5">
          {TRUST_BADGES.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.li
                key={badge.title}
                className="flex items-start gap-4 border-b border-metallic-400/10 pb-5 last:border-0 last:pb-0"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-safety-orange/30 bg-safety-orange/10 text-safety-orange">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>
                <span>
                  <span className="block font-sans text-base font-bold tracking-wide text-metallic-100">
                    {badge.title}
                  </span>
                  <span className="mt-0.5 block font-sans text-sm tracking-normal text-metallic-400">
                    {badge.subtitle}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </ul>
        <motion.p
          className="mt-6 text-center font-sans text-xs font-semibold uppercase tracking-widest text-safety-orange"
          animate={{ opacity: burnout ? [1, 0.6, 1] : 1 }}
          transition={{ repeat: burnout ? Infinity : 0, duration: 0.5 }}
        >
          {burnout ? "Full Throttle — Book Now" : "Same-Week Service Available"}
            </motion.p>
      </div>
    </aside>
  );
}
