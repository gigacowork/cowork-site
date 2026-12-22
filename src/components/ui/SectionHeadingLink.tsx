import Link from "next/link";

import { Icon } from "./Icon";

export function SectionHeadingLink({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="flex w-full flex-col items-start md:relative">
      <h2 className="text-h3 font-medium text-text-primary md:w-full md:text-center md:text-h2">
        {title}
      </h2>
      <div className="flex pt-8 md:absolute md:top-0 md:right-0 md:pt-0">
        <Link
          href={href}
          className="flex items-center justify-center gap-8 rounded-full py-12 text-body-m text-text-primary transition-colors hover:bg-neutral-100 md:px-24"
        >
          <span className="whitespace-nowrap">{label}</span>
          <Icon src="/img/icons/arrow-next.svg" className="size-[16px] text-icon-primary" />
        </Link>
      </div>
    </div>
  );
}
