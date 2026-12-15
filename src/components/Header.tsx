"use client";

import { useEffect, useState } from "react";
import type { Locale, SiteContent } from "@/content/site";
import { LogoMark } from "./Brand";
import { LanguageToggle } from "./LanguageToggle";
import { BotaoWhatsApp } from "./ui";

export function Header({
  locale,
  c,
}: {
  locale: Locale;
  c: SiteContent;
}) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [sobreHeroi, setSobreHeroi] = useState(true);

  useEffect(() => {
    const actualizar = () => {
      const hero = document.getElementById("inicio");
      const altura = hero?.getBoundingClientRect().height ?? window.innerHeight;
      setSobreHeroi(window.scrollY < altura - 88);
    };
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, []);

  useEffect(() => {
    if (!menuAberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setMenuAberto(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [menuAberto]);

  const transparente = sobreHeroi && !menuAberto;

  return (
    <header
      id="topo"
      className={`fixed inset-x-0 top-0 z-60 border-b transition-colors duration-300 ${
        transparente
          ? "border-transparent bg-transparent text-paper"
          : "border-ink/14 bg-paper/95 text-ink backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex min-h-18 w-full max-w-[1180px] items-center gap-4 px-[clamp(1.25rem,4vw,2.75rem)] min-[981px]:gap-6">
        <a href="#inicio" className="mr-auto inline-flex items-center gap-2.5 no-underline">
          <LogoMark
            cor={transparente ? "paper" : "ink"}
            className="w-[38px] sm:w-[46px]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.12rem] font-extrabold tracking-[-0.01em]">
              WebSimples
            </span>
            <span
              className={`mt-1 font-mono text-[0.62rem] uppercase tracking-[0.26em] ${
                transparente ? "text-paper/70" : "text-muted"
              }`}
            >
              Technology
            </span>
          </span>
        </a>

        <nav
          id="nav"
          aria-label={c.ui.navRotulo}
          className={`flex flex-col items-start gap-0 max-[860px]:fixed max-[860px]:inset-x-0 max-[860px]:top-18 max-[860px]:border-b max-[860px]:border-ink/28 max-[860px]:bg-paper max-[860px]:px-[clamp(1.25rem,4vw,2.75rem)] max-[860px]:pt-2 max-[860px]:pb-5 max-[860px]:text-ink max-[860px]:transition-[opacity,transform,visibility] max-[860px]:duration-300 ${
            menuAberto
              ? "max-[860px]:visible max-[860px]:translate-y-0 max-[860px]:opacity-100"
              : "max-[860px]:invisible max-[860px]:-translate-y-2 max-[860px]:opacity-0"
          } min-[861px]:flex-row min-[861px]:items-center min-[861px]:gap-7`}
        >
          {c.navegacao.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuAberto(false)}
              className={`relative w-full border-b py-3.5 text-[1rem] font-medium no-underline transition-colors min-[861px]:w-auto min-[861px]:border-b-0 min-[861px]:py-1.5 min-[861px]:text-[0.94rem] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 max-[860px]:border-ink/14 max-[860px]:text-ink min-[861px]:hover:text-inherit ${
                transparente
                  ? "max-[860px]:border-ink/14 text-paper/90 after:bg-paper"
                  : "max-[860px]:border-ink/14 text-ink-soft after:bg-signal"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <LanguageToggle
          locale={locale}
          rotulos={c.alternarIdioma}
          sobreFundoEscuro={transparente}
        />

        <BotaoWhatsApp
          mensagem="geral"
          locale={locale}
          variante={transparente ? "glass" : "escura"}
          tamanho="sm"
          className="max-[860px]:px-2.5"
        >
          <span className="max-[860px]:hidden">{c.ui.whatsapp}</span>
        </BotaoWhatsApp>

        <button
          type="button"
          aria-expanded={menuAberto}
          aria-controls="nav"
          aria-label={menuAberto ? c.ui.fecharMenu : c.ui.abrirMenu}
          onClick={() => setMenuAberto((aberto) => !aberto)}
          className={`menu-toggle hidden size-[42px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[10px] border-[1.5px] p-0 max-[860px]:inline-flex ${
            transparente ? "border-paper/45" : "border-ink/28"
          }`}
        >
          <span
            className={`block h-[1.5px] w-[18px] bg-current transition-transform duration-300 ease-out-expo ${
              menuAberto ? "translate-y-[3.25px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-[18px] bg-current transition-transform duration-300 ease-out-expo ${
              menuAberto ? "-translate-y-[3.25px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>
    </header>
  );
}
