"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";
import { MessageCircle } from "lucide-react";
import { waUrl } from "@/lib/contact";

/**
 * Botão flutuante de WhatsApp.
 * Só aparece depois de passar o herói e some quando a secção de contacto está
 * visível — nessa altura já lá está o botão principal.
 */
export function FloatingWhatsApp({
  locale,
  rotulo,
}: {
  locale: Locale;
  rotulo: string;
}) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const contacto = document.getElementById("contacto");

    const actualizar = () => {
      const passouHeroi = window.scrollY > window.innerHeight * 0.7;
      let contactoVisivel = false;
      if (contacto) {
        const caixa = contacto.getBoundingClientRect();
        contactoVisivel =
          caixa.top < window.innerHeight * 0.85 && caixa.bottom > 0;
      }
      setVisivel(passouHeroi && !contactoVisivel);
    };

    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, []);

  return (
    <a
      href={waUrl("geral", locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={rotulo}
      className={`fixed right-[clamp(1rem,3vw,1.75rem)] bottom-[clamp(1rem,3vw,1.75rem)] z-70 grid size-[54px] place-items-center rounded-full bg-ink text-on-night shadow-[0_12px_28px_-12px_rgba(16,20,74,0.55)] transition-[transform,background-color,opacity,visibility] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-night-2 ${
        visivel
          ? "visible translate-y-0 scale-100 opacity-100"
          : "invisible translate-y-3.5 scale-92 opacity-0"
      }`}
    >
      <MessageCircle className="size-[1.45rem] fill-current" />
      <span
        aria-hidden="true"
        className="absolute top-[7px] right-[7px] size-[9px] rounded-full border-2 border-ink bg-wa status-dot"
      />
    </a>
  );
}
