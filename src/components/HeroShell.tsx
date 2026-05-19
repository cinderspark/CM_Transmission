import { ASSETS, BUSINESS } from "@/lib/constants";
import { ArrowRight, Award, MapPin, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";

const MOBILE_TRUST_BADGES = [
  { icon: Star, title: "4.9★ Google Reviews", subtitle: "Trusted by Irving drivers" },
  { icon: ShieldCheck, title: "24-Month Warranty", subtitle: "Work we stand behind" },
  { icon: Award, title: "ASE Certified Techs", subtitle: "Factory-grade diagnostics" },
] as const;

const DESKTOP_TRUST_BADGES = MOBILE_TRUST_BADGES;

/** Instant server HTML for hero — streams before any client bundles load. */
export default function HeroShell() {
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

      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal-950/90 via-charcoal-950/75 to-charcoal-950"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 48px,
            #ff6b1a 48px,
            #ff6b1a 49px
          )`,
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 pb-28 pt-6 md:px-6 md:pb-24 md:pt-12 lg:flex-row lg:items-center lg:gap-14">
        <div className="flex-1">
          <div className="mb-6 flex justify-center md:mb-8 lg:justify-start">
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
          </div>

          <p className="section-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-metallic-400/20 bg-charcoal-900/60 px-3 py-1.5">
            <Star className="h-3.5 w-3.5 fill-safety-orange text-safety-orange" aria-hidden />
            Irving&apos;s Trusted Transmission Specialists
          </p>

          <h1
            id="hero-heading"
            className="max-w-2xl text-2xl font-bold uppercase leading-snug tracking-wider text-white sm:text-3xl md:text-4xl lg:max-w-3xl lg:text-[2.75rem] lg:leading-tight"
          >
            Premier{" "}
            <span className="text-safety-orange">Transmission</span> Repair
            &amp; Auto Service in Irving, TX
          </h1>

          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed tracking-normal text-metallic-300 md:text-lg">
            Slipping gears? Grinding brakes? Check engine light on? CM Transmission
            delivers honest diagnostics and same-week repairs—minutes from TX-161
            &amp; TX-183.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              id="hero-book-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-safety-orange px-8 py-4 font-sans text-base font-bold tracking-wide text-charcoal-950 shadow-glow transition hover:bg-safety-orange-dim active:scale-[0.98]"
            >
              Book Appointment
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-metallic-400/30 bg-charcoal-800/80 px-8 py-4 font-sans text-base font-semibold tracking-wide text-metallic-100 backdrop-blur transition hover:border-safety-orange/50 hover:text-safety-orange"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>

          <address className="mt-6 flex items-start gap-2 not-italic font-sans text-sm tracking-normal text-metallic-400">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety-orange" aria-hidden />
            <span>
              {BUSINESS.address.full} · Serving Irving, Dallas, Grand Prairie &amp;
              DFW
            </span>
          </address>

          <ul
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
          </ul>
        </div>

        <aside
          className="relative mt-10 hidden w-full max-w-md flex-col md:mt-0 md:flex md:flex-1"
          aria-label="Shop credentials"
        >
          <div className="overflow-hidden rounded-2xl border border-metallic-400/15 bg-charcoal-900/70 p-8 shadow-2xl backdrop-blur-md">
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-safety-orange">
              Why CM Transmission
            </p>
            <ul className="mt-6 space-y-5">
              {DESKTOP_TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <li
                    key={badge.title}
                    className="flex items-start gap-4 border-b border-metallic-400/10 pb-5 last:border-0 last:pb-0"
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
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-center font-sans text-xs font-semibold uppercase tracking-widest text-safety-orange">
              Same-Week Service Available
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
