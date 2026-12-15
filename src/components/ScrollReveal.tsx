"use client";

import { useEffect } from "react";

/**
 * Revela os elementos marcados com `data-reveal` à medida que entram no ecrã.
 *
 * Montado uma única vez na página; não renderiza nada, limita-se a observar
 * o DOM. Se o IntersectionObserver falhar, um ouvinte de scroll faz o mesmo
 * trabalho — o conteúdo nunca fica invisível.
 */
export function ScrollReveal() {
  useEffect(() => {
    const alvos = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (alvos.length === 0) return;

    const revelar = (el: HTMLElement) => el.classList.add("is-in");

    // atraso em cascata entre irmãos do mesmo bloco
    alvos.forEach((el) => {
      const irmaos = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--d", `${Math.min(Math.max(irmaos.indexOf(el), 0), 3) * 30}ms`);
    });

    const porRevelar = new Set(alvos);

    const revelarVisiveis = () => {
      const limite = window.innerHeight;
      porRevelar.forEach((el) => {
        if (el.getBoundingClientRect().top < limite) {
          revelar(el);
          porRevelar.delete(el);
        }
      });
    };

    // rede de segurança: se o observador não disparar, o scroll trata do assunto
    const aoFazerScroll = () => {
      if (porRevelar.size === 0) {
        window.removeEventListener("scroll", aoFazerScroll);
        return;
      }
      revelarVisiveis();
    };

    const temObservador = typeof IntersectionObserver !== "undefined";

    if (!temObservador) {
      revelarVisiveis();
      window.addEventListener("scroll", aoFazerScroll, { passive: true });
      return () => window.removeEventListener("scroll", aoFazerScroll);
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target as HTMLElement;
          revelar(el);
          porRevelar.delete(el);
          observador.unobserve(el);
        });
      },
      { rootMargin: "0px", threshold: 0.1 }
    );

    alvos.forEach((el) => observador.observe(el));
    window.addEventListener("scroll", aoFazerScroll, { passive: true });

    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", aoFazerScroll);
    };
  }, []);

  return null;
}
