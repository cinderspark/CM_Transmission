"use client";

import dynamic from "next/dynamic";

const MobileNav = dynamic(() => import("@/components/MobileNav"), {
  ssr: false,
});

export default function MobileNavLazy() {
  return <MobileNav />;
}
