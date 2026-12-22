import { Image } from "./Image";

export type PressLogoData = { src: string; width: number; height: number; preserveColors?: boolean };

export function PressLogo({ logo, source, className = "" }: {
  logo: PressLogoData;
  source: string;
  className?: string;
}) {
  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={source}
      className={`h-auto max-w-full shrink-0 ${logo.preserveColors ? "" : "company-logo-image"} ${className}`}
    />
  );
}
