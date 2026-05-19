"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { REVIEWS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useMemo, useState } from "react";

type Review = (typeof REVIEWS)[number];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-safety-orange text-safety-orange"
          aria-hidden
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <motion.article
      className="w-[350px] shrink-0 rounded-xl border border-white/5 bg-zinc-900/60 p-6 shadow-xl backdrop-blur-md md:w-[400px]"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      <StarRating count={review.rating} />
      <blockquote className="mt-4">
        <p className="font-sans text-sm leading-relaxed tracking-normal text-zinc-300 md:text-base">
          &ldquo;{review.text}&rdquo;
        </p>
        <footer className="mt-5 border-t border-white/5 pt-4">
          <cite className="not-italic">
            <span className="font-sans text-sm font-bold tracking-wide text-metallic-100">
              {review.author}
            </span>
            <time
              dateTime={review.date}
              className="mt-0.5 block font-sans text-xs tracking-normal text-metallic-400"
            >
              {new Date(review.date).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </time>
          </cite>
        </footer>
      </blockquote>
    </motion.article>
  );
}

export default function ReviewCarousel() {
  const [isPaused, setIsPaused] = useState(false);

  const marqueeItems = useMemo(
    () => [...REVIEWS, ...REVIEWS] as Review[],
    []
  );

  return (
    <div
      id="reviews"
      className="mt-16 border-t border-white/5 pt-16 md:mt-20 md:pt-20"
      aria-labelledby="reviews-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal>
          <p className="section-eyebrow text-center">Google Reviews</p>
          <h2
            id="reviews-heading"
            className="mt-3 text-center font-heading text-2xl font-bold uppercase tracking-wider text-metallic-100 sm:text-3xl md:text-4xl"
          >
            Driven By Trust
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center font-sans text-sm tracking-normal text-metallic-400">
            5.0 average · Irving&apos;s most trusted transmission specialists
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal className="relative mt-10 md:mt-12" delay={0.08}>
        <div
          className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-charcoal-900 via-charcoal-900/80 to-transparent md:w-20"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-charcoal-900 via-charcoal-900/80 to-transparent md:w-20"
            aria-hidden
          />

          <motion.div
            className={`flex w-max gap-5 px-4 py-2 will-change-transform md:gap-6 md:px-6 ${
              isPaused ? "marquee-paused" : "marquee-running"
            }`}
            style={{ transform: "translate3d(0, 0, 0)" }}
            role="list"
            aria-label="Customer reviews marquee"
          >
            {marqueeItems.map((review, index) => (
              <div key={`${review.id}-${index}`} role="listitem">
                <ReviewCard review={review} />
              </div>
            ))}
          </motion.div>
        </div>

        <p className="mt-6 text-center font-sans text-xs tracking-wide text-metallic-500">
          Hover or focus a card to pause
        </p>
      </ScrollReveal>
    </div>
  );
}
