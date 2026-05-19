interface SectionSkeletonProps {
  className?: string;
  label?: string;
}

export default function SectionSkeleton({
  className = "h-40",
  label = "Loading section",
}: SectionSkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-zinc-900/50 ${className}`}
      role="status"
      aria-label={label}
    />
  );
}
