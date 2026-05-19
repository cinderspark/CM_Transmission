"use client";

import { ASSETS, BUSINESS } from "@/lib/constants";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

const BurnoutEffect = dynamic(() => import("@/components/BurnoutEffect"), {
  ssr: false,
});

const HeroTrustPanel = dynamic(() => import("@/components/HeroTrustPanel"), {
  ssr: false,
  loading: () => (
    <div
      className="mt-10 hidden h-80 max-w-md rounded-2xl bg-charcoal-900/50 md:block"
      aria-hidden
    />
  ),
});

interface HeroProps {
  onBookClick?: () => void;
}

const MOBILE_TRUST_BADGES = [
  { icon: Star, title: "4.9★ Google Reviews", subtitle: "Trusted by Irving drivers" },
  { icon: ShieldCheck, title: "24-Month Warranty", subtitle: "Work we stand behind" },
  { icon: Award, title: "ASE Certified Techs", subtitle: "Factory-grade diagnostics" },
] as const;

export default function Hero({ onBookClick }: HeroProps) {
  const [burnout, setBurnout] = useState(false);

  const triggerBurnout = () => {
    setBurnout(true);
    setTimeout(() => setBurnout(false), 2400);
  };

  const handleBook = () => {
    triggerBurnout();
    onBookClick?.();
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden pt-20 md:pt-24"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-charcoal-950" aria-hidden />

      <Image
        src={ASSETS.heroBackground}
        alt=""
        fill
        priority
        fetchPriority="high"
        loading="eager"
        className="object-cover opacity-25"
        sizes="100vw"
        quality={75}
        aria-hidden
      />

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-charcoal-950/90 via-charcoal-950/75 to-charcoal-950"
        aria-hidden
      />

      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 48px,
            #ff6b1a 48px,
            #ff6b1a 49px
          )`,
        }}
        animate={{ x: burnout ? [0, -49] : 0 }}
        transition={{ duration: 0.3, repeat: burnout ? Infinity : 0, ease: "linear" }}
        aria-hidden
      />

      {burnout && <BurnoutEffect active={burnout} />}

      <motion.div
        className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 pb-28 pt-6 md:px-6 md:pb-24 md:pt-12 lg:flex-row lg:items-center lg:gap-14"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        <div className="flex-1">
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-6 flex justify-center md:mb-8 lg:justify-start"
          >
            <Image
              src={ASSETS.logo}
              alt={`${BUSINESS.name} logo`}
              width={320}
              height={320}
              priority
              fetchPriority="high"
              loading="eager"
              className="h-20 w-auto object-contain sm:h-24 md:h-28"
            />
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="section-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-metallic-400/20 bg-charcoal-900/60 px-3 py-1.5"
          >
            <Star className="h-3.5 w-3.5 fill-safety-orange text-safety-orange" aria-hidden />
            Irving&apos;s Trusted Transmission Specialists
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="max-w-2xl text-2xl font-bold uppercase leading-snug tracking-wider text-white sm:text-3xl md:text-4xl lg:max-w-3xl lg:text-[2.75rem] lg:leading-tight"
          >
            Premier{" "}
            <span className="text-safety-orange">Transmission</span> Repair
            &amp; Auto Service in Irving, TX
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-5 max-w-xl font-sans text-base leading-relaxed tracking-normal text-metallic-300 md:text-lg"
          >
            Slipping gears? Grinding brakes? Check engine light on? CM Transmission
            delivers honest diagnostics and same-week repairs—minutes from TX-161
            &amp; TX-183.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={handleBook}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-safety-orange px-8 py-4 font-sans text-base font-bold tracking-wide text-charcoal-950 shadow-glow transition hover:bg-safety-orange-dim active:scale-[0.98]"
            >
              Book Appointment
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-metallic-400/30 bg-charcoal-800/80 px-8 py-4 font-sans text-base font-semibold tracking-wide text-metallic-100 backdrop-blur transition hover:border-safety-orange/50 hover:text-safety-orange"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </motion.div>

          <motion.address
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="mt-6 flex items-start gap-2 not-italic font-sans text-sm tracking-normal text-metallic-400"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety-orange" aria-hidden />
            <span>
              {BUSINESS.address.full} · Serving Irving, Dallas, Grand Prairie &amp;
              DFW
            </span>
          </motion.address>

          <motion.ul
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-8 flex flex-col gap-3 md:hidden"
            aria-label="Trust highlights"
          >
            {MOBILE_TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <li
                  key={badge.title}
                  className="flex items-center gap-3 rounded-xl border border-metallic-400/15 bg-charcoal-900/50 px-4 py-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-safety-orange/10 text-safety-orange">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-sans text-sm font-bold tracking-wide text-metallic-100">
                      {badge.title}
                    </span>
                    <span className="block font-sans text-xs tracking-normal text-metallic-400">
                      {badge.subtitle}
                    </span>
                  </span>
                </li>
              );
            })}
          </motion.ul>
        </div>

        <HeroTrustPanel burnout={burnout} />
      </motion.div>
    </section>
  );
}
