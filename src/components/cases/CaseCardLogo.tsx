import type { CSSProperties } from "react";
import { Image } from "@/components/ui/Image";
import type { CaseLogo } from "@/content/cases";

export function cardLogoHeight(logo?: CaseLogo, defaultHeight = 32) {
  return logo ? Math.min(logo.height, logo.cardHeight ?? logo.maxHeight ?? defaultHeight) : defaultHeight;
}

export function CaseCardLogo({
  logo,
  alt,
  defaultHeight = 32,
  className = logo.className,
}: {
  logo: CaseLogo;
  alt: string;
  defaultHeight?: number;
  className?: string;
}) {
  const height = cardLogoHeight(logo, defaultHeight);
  const filterClass = logo.preserveColors ? "" : "company-logo-image";

  return (
    <Image
      src={logo.src}
      alt={alt}
      width={logo.width}
      height={logo.height}
      className={`${className} ${filterClass} h-[var(--case-logo-mobile-height)] w-auto object-contain object-left md:h-[var(--case-logo-height)]`}
      style={{
        "--case-logo-height": `${height}px`,
        "--case-logo-mobile-height": `${logo.mobileCardHeight ?? height}px`,
      } as CSSProperties}
    />
  );
}
