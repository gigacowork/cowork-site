import type { Metadata } from "next";
import { CookieNotice } from "@/components/interactive/CookieNotice";
import Footer from "@/components/sections/Footer";
import { pageMetadata } from "@/lib/site";
import { USE_CASES } from "@/lib/use-cases";
import TestHomeSections from "../(site)/test/TestHomeSections";
import Hero from "./Hero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "GigaCowork — делегируйте работу ИИ-агентам",
    description: "Примеры работы ИИ-агентов для закупок, продаж, финансов, подбора персонала и проверки договоров.",
    path: "/test2/",
  }),
  robots: { index: false, follow: false },
};

export default function TestHomeV2() {
  return (
    <>
      <main>
        <Hero audiences={USE_CASES.map(({ slug, navLabel }) => ({ slug, navLabel }))} />
        <TestHomeSections />
      </main>
      <Footer />
      <CookieNotice />
    </>
  );
}
