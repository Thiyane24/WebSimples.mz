import type { Locale, SiteContent } from "@/content/site";
import { Contact } from "./Contact";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { PainStrip } from "./PainStrip";
import { Process } from "./Process";
import { Products } from "./Products";
import { Projects } from "./Projects";
import { ScrollReveal } from "./ScrollReveal";
import { Services } from "./Services";

/** Página completa. Recebe o idioma e o conteúdo já resolvido. */
export function Site({
  locale,
  c,
}: {
  locale: Locale;
  c: SiteContent;
}) {
  return (
    <>
      <a
        href="#conteudo"
        className="absolute top-0 -left-[9999px] z-999 rounded-br-lg bg-ink px-4 py-3 text-paper focus:left-0"
      >
        {c.skip}
      </a>

      <Header locale={locale} c={c} />

      <main id="conteudo">
        <Hero c={c} locale={locale} />
        <PainStrip c={c} />
        <Services c={c} />
        <Projects c={c} locale={locale} />
        <Products c={c} locale={locale} />
        <Process c={c} />
        <Contact c={c} locale={locale} />
      </main>

      <Footer c={c} />
      <FloatingWhatsApp locale={locale} rotulo={c.ui.fabRotulo} />
      <ScrollReveal />
    </>
  );
}
