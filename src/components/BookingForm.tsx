"use client";

import BurnoutEffect from "@/components/BurnoutEffect";
import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES } from "@/lib/constants";
import type { ApiResponse } from "@/lib/types";
import { motion } from "framer-motion";
import { Calendar, Loader2, Send } from "lucide-react";
import { FormEvent, useState } from "react";

interface BookingFormProps {
  onSubmitStart?: () => void;
}

export default function BookingForm({ onSubmitStart }: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [burnout, setBurnout] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const minDate = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    setBurnout(true);
    onSubmitStart?.();

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, date, message }),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Booking failed");
      }

      setFeedback({
        type: "success",
        text: "You're booked! Check your email for confirmation—we'll call to confirm your time slot.",
      });
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setDate("");
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please call us directly.",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setBurnout(false), 2200);
    }
  };

  return (
    <section
      id="book"
      className="relative overflow-hidden border-t border-metallic-400/10 bg-charcoal-900 py-20 md:py-28"
      aria-labelledby="book-heading"
    >
      <BurnoutEffect active={burnout} />

      <motion.div className="relative z-10 mx-auto max-w-3xl px-4 md:px-6">
        <ScrollReveal>
          <p className="section-eyebrow text-electric-blue">
            Schedule Service
          </p>
          <h2 id="book-heading" className="section-title mt-2">
            Book Your Appointment Online
          </h2>
          <p className="mt-4 font-sans tracking-normal text-metallic-300">
            Request a time—we&apos;ll confirm by phone and send you an email
            receipt instantly.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10" delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-metallic-400/15 bg-charcoal-950/80 p-6 backdrop-blur md:p-8"
          >
            <motion.div className="grid gap-5 sm:grid-cols-2">
              <motion.div>
                <label htmlFor="book-name" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                  Full Name *
                </label>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 font-sans tracking-normal text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                  placeholder="John Smith"
                  autoComplete="name"
                />
              </motion.div>
              <motion.div>
                <label htmlFor="book-phone" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                  Phone *
                </label>
                <input
                  id="book-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 font-sans tracking-normal text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                  placeholder="(214) 555-0123"
                  autoComplete="tel"
                />
              </motion.div>
            </motion.div>

            <div>
              <label htmlFor="book-email" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                Email (for receipt)
              </label>
              <input
                id="book-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                placeholder="you@email.com"
                autoComplete="email"
              />
            </div>

            <motion.div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="book-service" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                  Service *
                </label>
                <select
                  id="book-service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 font-sans tracking-normal text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <motion.div>
                <label htmlFor="book-date" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                  Preferred Date *
                </label>
                <div className="relative mt-1.5">
                  <Calendar
                    className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-metallic-400"
                    aria-hidden
                  />
                  <input
                    id="book-date"
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-metallic-400/20 bg-charcoal-800 py-3 pl-11 pr-4 font-sans tracking-normal text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                  />
                </div>
              </motion.div>
            </motion.div>

            <div>
              <label htmlFor="book-message" className="block font-sans text-sm font-medium tracking-wide text-metallic-200">
                Symptoms / Notes
              </label>
              <textarea
                id="book-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full resize-none rounded-xl border border-metallic-400/20 bg-charcoal-800 px-4 py-3 font-sans tracking-normal text-metallic-100 outline-none focus:ring-2 focus:ring-safety-orange/50"
                placeholder="e.g. transmission slipping in 2nd gear..."
              />
            </div>

            {feedback && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-lg px-4 py-3 text-sm ${
                  feedback.type === "success"
                    ? "border border-electric-blue/30 bg-electric-blue/10 text-electric-blue"
                    : "border border-red-500/30 bg-red-500/10 text-red-400"
                }`}
              >
                {feedback.text}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-safety-orange px-6 py-4 font-sans text-base font-bold tracking-wide text-charcoal-950 shadow-glow transition hover:bg-safety-orange-dim disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" aria-hidden />
                  Book Appointment
                </>
              )}
            </button>
          </form>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
