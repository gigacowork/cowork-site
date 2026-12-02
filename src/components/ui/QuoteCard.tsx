import type { ReactNode } from "react";

import { Image } from "@/components/ui/Image";

export function QuoteCard({
  children,
  attribution,
  attributionFirst,
}: {
  children: ReactNode;
  attribution?: ReactNode;
  attributionFirst?: boolean;
}) {
  const caption = attribution ? (
    <figcaption className="order-last flex flex-col text-body-m text-text-tertiary">
      {attribution}
    </figcaption>
  ) : null;

  return (
    <figure className="flex flex-col gap-16 rounded-24 bg-bg-footer p-24 md:gap-24 md:p-[30px]">
      {attributionFirst ? caption : null}
      <Image src="/img/cases/quote.svg" alt="" width={40} height={19} className="h-[19px] w-[40px]" />
      <blockquote className="flex flex-col gap-16">{children}</blockquote>
      {attributionFirst ? null : caption}
    </figure>
  );
}
