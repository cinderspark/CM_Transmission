"use client";

import BurnoutEffect from "@/components/BurnoutEffect";
import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Calculator, Zap } from "lucide-react";
import { useMemo, useState } from "react";

const VEHICLE_TYPES = [
  { id: "sedan", label: "Sedan / Coupe", multiplier: 1 },
  { id: "suv", label: "SUV / Truck", multiplier: 1.15 },
  { id: "heavy", label: "Heavy Duty / Diesel", multiplier: 1.35 },
] as const;

const BASE_ESTIMATES: Record<string, { low: number; high: number }> = {
  "transmission-flush": { low: 149, high: 249 },
  "brake-pads": { low: 189, high: 349 },
  "oil-change": { low: 59, high: 99 },
  "check-engine": { low: 89, high: 149 },
  "transmission-repair": { low: 899, high: 2800 },
  "general-repair": { low: 120, high: 450 },
};

export default function InteractiveQuote() {
  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [vehicleType, setVehicleType] = useState<(typeof VEHICLE_TYPES)[number]["id"]>("sedan");
  const [urgent, setUrgent] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [burnout, setBurnout] = useState(false);

  const estimate = useMemo(() => {
    const base = BASE_ESTIMATES[serviceId] ?? { low: 99, high: 299 };
    const vehicle = VEHICLE_TYPES.find((v) => v.id === vehicleType)!;
    const urgencyMult = urgent ? 1.1 : 1;
    return {
      low: Math.round(base.low * vehicle.multiplier * urgencyMult),
      high: Math.round(base.high * vehicle.multiplier * urgencyMult),
    };
  }, [serviceId, vehicleType, urgent]);

  const handleReveal = () => {
    setRevealed(true);
    setBurnout(true);
    setTimeout(() => setBurnout(false), 2000);
  };

  return (
    <section
      id="quote"
      className="relative overflow-hidden border-t border-metallic-400/10 bg-charcoal-950 py-20 md:py-28"
      aria-labelledby="quote-heading"
    >
      <BurnoutEffect active={burnout} className="z-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal>
          <p className="section-eyebrow">
            Instant Estimate
          </p>
          <h2 id="quote-heading" className="section-title mt-2">
            Get a Ballpark Quote in Seconds
          </h2>
          <p className="mt-4 max-w-2xl font-sans tracking-normal text-metallic-300">
            Transparent ranges before you visit—final price confirmed after our
            in-shop inspection. No surprises.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10" delay={0.1}>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6 rounded-2xl border border-metallic-400/15 bg-charcoal-900/80 p-6 backdrop-blur md:p-8">
              <motion.div>
                <label
                  htmlFor="quote-service"
                  className="block font-sans text-sm font-semibold tracking-wide text-metallic-200"
                >
                  Select Service
                </label>
                <select
                  id="quote-service"
                  value={serviceId}
                  onChange={(e) => {
                    setServiceId(e.target.value);
                    setRevealed(false);
                  }}
                  className="mt-2 w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 font-sans tracking-normal text-metallic-100 outline-none ring-safety-orange/50 focus:ring-2"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </motion.div>

              <div>
                <span className="block font-sans text-sm font-semibold tracking-wide text-metallic-200">
                  Vehicle Type
                </span>
                <motion.div className="mt-2 flex flex-wrap gap-2" layout>
                  {VEHICLE_TYPES.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVehicleType(v.id);
                        setRevealed(false);
                      }}
                      className={`rounded-lg px-4 py-2 font-sans text-sm font-medium tracking-wide transition ${
                        vehicleType === v.id
                          ? "bg-safety-orange text-charcoal-950"
                          : "border border-metallic-400/20 text-metallic-300 hover:border-safety-orange/40"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </motion.div>
              </div>

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={urgent}
                  onChange={(e) => {
                    setUrgent(e.target.checked);
                    setRevealed(false);
                  }}
                  className="h-5 w-5 rounded border-metallic-400/30 accent-safety-orange"
                />
                <span className="flex items-center gap-2 font-sans text-sm tracking-normal text-metallic-300">
                  <Zap className="h-4 w-4 text-safety-orange" aria-hidden />
                  Need same-week / rush service
                </span>
              </label>

              <button
                type="button"
                onClick={handleReveal}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-safety-orange to-safety-orange-dim px-6 py-4 font-sans text-base font-bold tracking-wide text-charcoal-950 shadow-glow transition hover:opacity-95 active:scale-[0.99]"
              >
                <Calculator className="h-5 w-5" aria-hidden />
                Calculate Estimate
              </button>
            </div>

            <motion.div
              className="flex flex-col justify-center rounded-2xl border border-metallic-400/20 bg-gradient-to-br from-charcoal-800 to-charcoal-900 p-8"
              animate={revealed ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              {revealed ? (
                <>
                  <p className="text-sm uppercase tracking-widest text-metallic-400">
                    Estimated Range
                  </p>
                  <p className="mt-2 font-heading text-4xl font-bold uppercase tracking-wider text-metallic-100 md:text-5xl">
                    ${estimate.low}
                    <span className="text-2xl text-metallic-400"> – </span>$
                    {estimate.high}
                  </p>
                  <p className="mt-4 font-sans text-sm tracking-normal text-metallic-300">
                    *Ballpark only. Final quote after inspection at our Irving
                    shop on N Belt Line Rd.
                  </p>
                  <a
                    href="#book"
                    className="mt-6 inline-flex items-center justify-center rounded-xl border border-safety-orange bg-safety-orange/10 px-6 py-3 font-sans text-sm font-semibold tracking-wide text-safety-orange transition hover:bg-safety-orange hover:text-charcoal-950"
                  >
                    Lock In Your Appointment →
                  </a>
                </>
              ) : (
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: 1 }}
                >
                  <Calculator
                    className="mx-auto h-16 w-16 text-metallic-400/40"
                    aria-hidden
                  />
                  <p className="mt-4 text-metallic-400">
                    Configure your service and hit calculate for an instant
                    range.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
