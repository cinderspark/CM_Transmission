import Footer from "@/components/Footer";
import HeaderEnhancements from "@/components/HeaderEnhancements";
import HeaderShell from "@/components/HeaderShell";
import HeroEnhancements from "@/components/HeroEnhancements";
import HeroShell from "@/components/HeroShell";
import HomeBelowFold from "@/components/HomeBelowFold";
import MobileNavLazy from "@/components/MobileNavLazy";
import BelowFoldSkeleton from "@/components/skeletons/BelowFoldSkeleton";
import { Suspense } from "react";

/**
 * Fully static homepage — no awaits, DB, or external APIs on render.
 * Integrations (Supabase / Twilio / Resend) run only in POST /api/book.
 */
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <HeaderShell />
      <Suspense fallback={null}>
        <HeaderEnhancements />
      </Suspense>

      <main>
        <div className="relative">
          <HeroShell />
          <Suspense fallback={null}>
            <HeroEnhancements />
          </Suspense>
        </div>

        <Suspense fallback={<BelowFoldSkeleton />}>
          <HomeBelowFold />
        </Suspense>
      </main>

      <Footer />

      <Suspense fallback={null}>
        <MobileNavLazy />
      </Suspense>
    </>
  );
}
