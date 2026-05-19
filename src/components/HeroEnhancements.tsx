"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const BurnoutEffect = dynamic(() => import("@/components/BurnoutEffect"), {
  ssr: false,
});

/** Non-blocking motion overlay for hero — streams after HTML shell. */
export default function HeroEnhancements() {
  const [burnout, setBurnout] = useState(false);

  const triggerBurnout = useCallback(() => {
    setBurnout(true);
    window.setTimeout(() => setBurnout(false), 2400);
  }, []);

  useEffect(() => {
    const bookCta = document.getElementById("hero-book-cta");
    if (!bookCta) return;

    const onClick = (e: Event) => {
      triggerBurnout();
      const target = e.currentTarget as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        document.querySelector(target.hash)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    bookCta.addEventListener("click", onClick);
    return () => bookCta.removeEventListener("click", onClick);
  }, [triggerBurnout]);

  if (!burnout) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden
    >
      <BurnoutEffect active={burnout} />
    </div>
  );
}
