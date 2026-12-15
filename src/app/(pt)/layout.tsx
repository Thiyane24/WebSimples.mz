import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://websimples.mz"),
  title:
    "WebSimples Technology: Software para o seu negócio crescer",
  description:
    "Websites, automações de WhatsApp, software à medida e relatórios automáticos para pequenas e médias empresas moçambicanas. Fale connosco no WhatsApp.",
  alternates: {
    canonical: "/",
    languages: { pt: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "pt_MZ",
    alternateLocale: "en_MZ",
    siteName: "WebSimples Technology",
    title:
      "WebSimples Technology: Software para o seu negócio crescer",
    description:
      "Websites, automações de WhatsApp, software à medida e relatórios automáticos para PMEs moçambicanas.",
  },
};

export const viewport: Viewport = {
  themeColor: "#161616",
};

export default function PtLayout({ children }: LayoutProps<"/">) {
  return <RootShell lang="pt">{children}</RootShell>;
}
