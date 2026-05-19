import SectionSkeleton from "@/components/SectionSkeleton";

/** Instant fallback while below-fold client chunks stream in. */
export default function BelowFoldSkeleton() {
  return (
    <div className="border-t border-metallic-400/10 bg-charcoal-900">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="h-4 w-32 animate-pulse rounded bg-zinc-800" />
        <div className="mt-3 h-10 w-2/3 max-w-lg animate-pulse rounded bg-zinc-800" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SectionSkeleton key={i} className="h-72" label="Loading service" />
          ))}
        </div>
        <SectionSkeleton
          className="mt-16 h-48 w-full"
          label="Loading customer reviews"
        />
      </div>
    </div>
  );
}
