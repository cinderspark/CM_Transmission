import { ASSETS, BUSINESS } from "@/lib/constants";
import Image from "next/image";

interface NavbarBrandProps {
  priority?: boolean;
  className?: string;
}

export default function NavbarBrand({
  priority = false,
  className = "",
}: NavbarBrandProps) {
  return (
    <span
      className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <Image
        src={ASSETS.logo}
        alt={`${BUSINESS.name} logo`}
        width={120}
        height={120}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        className="h-9 w-auto shrink-0 object-contain sm:h-10 md:h-11"
      />
      <span className="min-w-0 leading-tight">
        <span className="block font-sans text-sm font-bold uppercase tracking-wide text-metallic-100 md:hidden">
          CM Transmission
        </span>
        <span className="hidden font-sans text-sm font-bold uppercase tracking-wide text-metallic-100 md:block md:text-base">
          CM Transmission &amp; Auto Services
        </span>
      </span>
    </span>
  );
}
