import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Locale, SiteContent } from "@/content/site";
import { BotaoWhatsApp } from "./ui";

/** Full-bleed editorial hero: fotografia, gradiente direccional e CTA ancorado. */
export function Hero({ c, locale }: { c: SiteContent; locale: Locale }) {
  const { heroi } = c;

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-night text-paper min-[768px]:min-h-[100svh]"
    >
      <Image
        src="/images/hero-architecture.jpg"
        alt={heroi.imagemAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_42%]"
      />

      {/* Gradiente direccional: protege a navegação e o título sem caixas. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(22,22,22,0.45)_0%,rgba(22,22,22,0.15)_45%,rgba(22,22,22,0.82)_100%)]"
      />

      <div className="relative z-1 mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)] pt-28 pb-14 md:pb-20">
        <div data-reveal className="max-w-3xl">
          <h1
            id="inicio-titulo"
            className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-semibold tracking-tight text-balance text-[#FFFFFF]"
          >
            {heroi.titulo} <em className="not-italic">{heroi.destaque}</em>.
          </h1>

          <p className="mt-5 max-w-[58ch] text-[clamp(1rem,0.96rem+0.45vw,1.2rem)] leading-[1.55] text-paper/85">
            {heroi.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <BotaoWhatsApp
              mensagem="geral"
              locale={locale}
              tamanho="lg"
              className="max-[560px]:w-full"
            >
              {heroi.ctaPrimario}
            </BotaoWhatsApp>

            <a
              href="#servicos"
              className="inline-flex min-h-11 items-center gap-2 text-[0.98rem] font-medium text-paper no-underline transition-colors hover:text-white"
            >
              {heroi.ctaSecundario}
              <ArrowRight className="size-[1.05rem]" />
            </a>
          </div>

          <p className="mt-5 text-[0.82rem] text-paper/60">{heroi.nota}</p>
        </div>
      </div>
    </section>
  );
}
