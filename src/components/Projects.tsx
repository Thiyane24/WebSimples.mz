"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Locale, SiteContent } from "@/content/site";
import { waUrl } from "@/lib/contact";
import { Button } from "./ui/button";
import { Eyebrow } from "./ui";

type PreviewView = "hero" | "menu";

export function Projects({ c, locale }: { c: SiteContent; locale: Locale }) {
  const { projetos } = c;
  const { conceito } = projetos;

  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<PreviewView>("hero");

  const scrollToView = (view: PreviewView) => {
    const el = viewportRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetTop = view === "hero" ? 0 : Math.round(el.scrollHeight * 0.595);
    el.scrollTo({
      top: targetTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveView(view);
  };

  const handleViewportScroll = () => {
    const el = viewportRef.current;
    if (!el || el.scrollHeight === 0) return;
    const nextView: PreviewView =
      el.scrollTop > el.scrollHeight * 0.32 ? "menu" : "hero";
    if (nextView !== activeView) {
      setActiveView(nextView);
    }
  };

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-t border-ink/12 bg-paper py-[clamp(4rem,9vw,7.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <div data-reveal className="mb-[clamp(2rem,4.5vw,3.25rem)]">
          <Eyebrow>{projetos.eyebrow}</Eyebrow>
          <h2
            id="projetos-titulo"
            className="max-w-[20ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-balance"
          >
            {projetos.titulo}
          </h2>
        </div>

        <article
          data-reveal
          className="grid overflow-hidden rounded-[16px] border border-ink/14 bg-paper min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
        >
          <div className="flex flex-col justify-between gap-7 p-[clamp(1.5rem,3.5vw,2.75rem)]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-signal-ink">
                  {conceito.categoria}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-ink/14 bg-paper-2 px-3 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.07em] text-ink">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-terracotta"
                  />
                  {conceito.badge}
                </span>
              </div>

              <h3 className="mt-5 max-w-[24ch] text-[clamp(1.55rem,1.2rem+1.15vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
                {conceito.titulo}
              </h3>

              <p className="mt-4 max-w-[48ch] leading-[1.65] text-ink-soft">
                {conceito.descricao}
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-ink/12 pt-5">
                {conceito.destaques.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-terracotta"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Button
                asChild
                variant="escura"
                size="md"
                className="max-[560px]:w-full"
              >
                <a
                  href={conceito.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {conceito.ctaPrimario}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-[1.05em] shrink-0"
                  />
                </a>
              </Button>

              <a
                href={waUrl("conceitoBica", locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 text-[0.92rem] font-medium text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink"
              >
                <span>{conceito.ctaSecundario}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-[1em] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center border-t border-ink/12 bg-paper-2 p-[clamp(1.5rem,3.5vw,2.5rem)] min-[981px]:border-t-0 min-[981px]:border-l">
            <div className="w-full max-w-[292px] overflow-hidden rounded-[28px] border border-ink/14 bg-paper shadow-[0_24px_48px_-18px_rgba(22,22,22,0.16),0_6px_16px_-6px_rgba(22,22,22,0.08)]">
              <div
                aria-hidden="true"
                className="flex h-6 items-center justify-center border-b border-ink/8 bg-paper"
              >
                <span className="h-1 w-11 rounded-full bg-ink/16" />
              </div>

              <div
                ref={viewportRef}
                onScroll={handleViewportScroll}
                tabIndex={0}
                role="region"
                aria-label={conceito.previewAria}
                className="phone-scroll h-[420px] overflow-y-auto overscroll-contain bg-paper sm:h-[455px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal"
              >
                <Image
                  src={conceito.imagem}
                  alt={conceito.imagemAlt}
                  width={786}
                  height={3707}
                  sizes="(max-width: 560px) 292px, 292px"
                  className="block h-auto w-full select-none"
                />
              </div>

              <div
                aria-hidden="true"
                className="flex h-4 items-center justify-center border-t border-ink/8 bg-paper"
              >
                <span className="h-1 w-20 rounded-full bg-ink/18" />
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
              <div
                role="group"
                aria-label={conceito.dicaScroll}
                className="inline-flex items-center rounded-full border border-ink/14 bg-paper/80 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => scrollToView("hero")}
                  aria-pressed={activeView === "hero"}
                  className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] transition-colors ${
                    activeView === "hero"
                      ? "bg-ink text-paper"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {conceito.vistaHero}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToView("menu")}
                  aria-pressed={activeView === "menu"}
                  className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] transition-colors ${
                    activeView === "menu"
                      ? "bg-ink text-paper"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {conceito.vistaMenu}
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
