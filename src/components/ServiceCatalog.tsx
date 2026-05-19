"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionSkeleton from "@/components/SectionSkeleton";
import { SERVICES } from "@/lib/constants";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Car,
  Cog,
  Disc,
  Droplet,
  ScanSearch,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

const ICON_MAP: Record<string, LucideIcon> = {
  cog: Cog,
  disc: Disc,
  droplet: Droplet,
  scan: ScanSearch,
  wrench: Wrench,
  car: Car,
};

const ReviewCarousel = dynamic(() => import("@/components/ReviewCarousel"), {
  ssr: false,
  loading: () => (
    <SectionSkeleton
      className="mt-16 h-48 w-full md:h-56"
      label="Loading customer reviews"
    />
  ),
});

export default function ServiceCatalog() {
  return (
    <section
      id="services"
      className="relative border-t border-metallic-400/10 bg-charcoal-900 py-20 md:py-28"
      aria-labelledby="services-heading"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #9aa3b0 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      <motion.div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal>
          <p className="section-eyebrow text-electric-blue">
            What We Fix
          </p>
          <h2 id="services-heading" className="section-title mt-2">
            Transmission Repair, Brakes &amp; Full Auto Service in Irving
          </h2>
          <p className="mt-4 max-w-2xl font-sans tracking-normal text-metallic-300">
            From transmission flush to check engine diagnostics—honest pricing
            and factory-grade parts for every make and model.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] ?? Wrench;
            return (
              <ScrollReveal key={service.id} delay={index * 0.06}>
                <motion.article
                  className="group relative h-full overflow-hidden rounded-2xl border border-metallic-400/15 bg-charcoal-800/60 backdrop-blur transition hover:border-safety-orange/40"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} at CM Transmission Irving`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/60 to-transparent"
                      aria-hidden
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-electric-blue/30 bg-charcoal-950/80 text-electric-blue backdrop-blur">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-base font-bold uppercase tracking-wide text-metallic-100">
                      {service.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed tracking-normal text-metallic-300">
                      {service.short}
                    </p>
                    <a
                      href="#book"
                      className="mt-4 inline-flex text-sm font-semibold text-safety-orange transition hover:text-safety-orange-dim"
                    >
                      Schedule this service →
                    </a>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>

        <ReviewCarousel />

        <ScrollReveal className="mt-16">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-2xl border border-metallic-400/10 bg-charcoal-950/50 p-6">
              <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-metallic-100 md:text-xl">
                Signs of a Slipping Transmission
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-metallic-300">
                <li>• RPMs rise but your vehicle doesn&apos;t accelerate</li>
                <li>• Delayed or harsh shifts between gears</li>
                <li>• Burning smell or dark transmission fluid</li>
                <li>• Grinding, whining, or clunking from the drivetrain</li>
              </ul>
              <p className="mt-4 text-sm text-metallic-400">
                If you searched &quot;transmission repair near me&quot; in Irving or
                Dallas—bring it to CM Transmission before minor wear becomes a
                major rebuild.
              </p>
            </article>
            <article className="rounded-2xl border border-metallic-400/10 bg-charcoal-950/50 p-6">
              <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-metallic-100 md:text-xl">
                Affordable Brake Maintenance
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-metallic-300">
                <li>• Squealing or grinding when you stop</li>
                <li>• Brake pedal feels soft or pulsates</li>
                <li>• Vehicle pulls to one side under braking</li>
                <li>• Dashboard brake warning light illuminated</li>
              </ul>
              <p className="mt-4 text-sm text-metallic-400">
                Our brake pad replacement service uses quality components and
                precision installs—serving Plymouth Park, Las Colinas, and all of
                DFW.
              </p>
            </article>
          </div>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
