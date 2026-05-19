import { ASSETS, BUSINESS } from "@/lib/constants";
import Image from "next/image";

export type BrandLogoSize = "sm" | "md" | "lg";

interface BrandLogoProps {
  size?: BrandLogoSize;
  priority?: boolean;
  className?: string;
}

const SIZE_MAP: Record<BrandLogoSize, string> = {
  sm: "h-8 w-auto",
  md: "h-10 w-auto md:h-12",
  lg: "h-14 w-auto md:h-16",
};

/** Logo image only — no border box. Use NavbarBrand in the header. */
export default function BrandLogo({
  size = "md",
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <Image
      src={ASSETS.logo}
      alt={`${BUSINESS.name} logo`}
      width={280}
      height={280}
      priority={priority}
      className={`${SIZE_MAP[size]} object-contain ${className}`}
    />
  );
}
