import type { Metadata } from "next";

import { OfficeCases } from "@/components/interactive/OfficeCases";
import { VISIBLE_CASES } from "@/content/cases";
import { pageMetadata } from "@/lib/site";
import { SpecialProjectHero } from "./SpecialProjectHero";

export const metadata: Metadata = pageMetadata({
  title: "Истории успеха наших клиентов — GigaCowork",
  description:
    "Как ИИ-агенты GigaCowork меняют российский бизнес: реальные кейсы и результаты компаний по всей стране.",
  path: "/success-stories/",
});

export default function SuccessStoriesPage() {
  return (
    <>
      <SpecialProjectHero />
      <OfficeCases cases={VISIBLE_CASES} />
    </>
  );
}
