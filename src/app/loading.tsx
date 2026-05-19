import HeaderShell from "@/components/HeaderShell";
import HeroShell from "@/components/HeroShell";

/** Route-level shell — streams immediately while page composes. */
export default function Loading() {
  return (
    <>
      <HeaderShell />
      <main>
        <HeroShell />
        <div className="min-h-[400px] animate-pulse bg-charcoal-900" aria-hidden />
      </main>
    </>
  );
}
