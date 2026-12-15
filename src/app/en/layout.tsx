import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://websimples.mz"),
  title:
    "WebSimples Technology: Software for your business to grow",
  description:
    "Websites, WhatsApp automations, custom software and automated reports for small and medium businesses in Mozambique. Talk to us on WhatsApp.",
  alternates: {
    canonical: "/en",
    languages: { pt: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "en_MZ",
    alternateLocale: "pt_MZ",
    siteName: "WebSimples Technology",
    title: "WebSimples Technology: Software for your business to grow",
    description:
      "Websites, WhatsApp automations, custom software and automated reports for SMEs in Mozambique.",
  },
};

export const viewport: Viewport = {
  themeColor: "#161616",
};

export default function EnLayout({ children }: LayoutProps<"/en">) {
  return <RootShell lang="en">{children}</RootShell>;
}
