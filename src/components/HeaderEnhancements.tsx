"use client";

import { useEffect } from "react";

/** Adds scroll styling to server-rendered header without blocking first paint. */
export default function HeaderEnhancements() {
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 24) {
        header.classList.add("header-scrolled");
      } else {
        header.classList.remove("header-scrolled");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
