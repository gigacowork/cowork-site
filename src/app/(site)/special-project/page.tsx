import type { Metadata } from "next";
import Link from "next/link";

import { asset } from "@/lib/asset";
import { absoluteUrl } from "@/lib/site";
import { SpecialProjectRedirect } from "./SpecialProjectRedirect";

export const metadata: Metadata = {
  title: "Кейсы — спецпроект GigaCowork",
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl("/success-stories/") },
};

export default function SpecialProjectRedirectPage() {
  return (
    <section className="container-page min-h-screen py-120">
      <SpecialProjectRedirect />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${asset("/success-stories/")}`} />
      </noscript>
      <p className="text-body-l text-text-primary">
        У спецпроекта новый адрес.{" "}
        <Link href="/success-stories/" className="text-link">
          Открыть спецпроект
        </Link>
      </p>
    </section>
  );
}
