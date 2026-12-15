"use client";

import type { Locale, SiteContent } from "@/content/site";

/**
 * Alternador PT / EN. São dois links reais para duas rotas — o Google indexa
 * as duas versões e o `hreflang` no metadata aponta uma para a outra.
 */
export function LanguageToggle({
  locale,
  rotulos,
  sobreFundoEscuro = false,
}: {
  locale: Locale;
  rotulos: SiteContent["alternarIdioma"];
  sobreFundoEscuro?: boolean;
}) {
  const opcoes: { chave: Locale; href: string; texto: string }[] = [
    { chave: "pt", href: "/", texto: rotulos.pt },
    { chave: "en", href: "/en", texto: rotulos.en },
  ];

  return (
    <nav
      aria-label={rotulos.rotulo}
      className={`inline-flex items-center rounded-full border p-0.5 ${
        sobreFundoEscuro ? "border-paper/35" : "border-ink/28"
      }`}
    >
      {opcoes.map((opcao) => {
        const activo = opcao.chave === locale;
        return (
          <a
            key={opcao.chave}
            href={opcao.href}
            hrefLang={opcao.chave}
            aria-current={activo ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 font-mono text-[0.68rem] leading-none tracking-[0.08em] no-underline transition-colors ${
              activo
                ? sobreFundoEscuro
                  ? "bg-paper text-ink"
                  : "bg-ink text-paper"
                : sobreFundoEscuro
                  ? "text-paper/75 hover:text-paper"
                  : "text-muted hover:text-ink"
            }`}
          >
            {opcao.texto}
          </a>
        );
      })}
    </nav>
  );
}
