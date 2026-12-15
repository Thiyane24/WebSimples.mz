import type { Locale } from "@/content/site";

/**
 * Dados de contacto da WebSimples.
 *
 * Alterar aqui muda todos os botões do site de uma vez.
 */

export const CONTACTO = {
  /** Número de WhatsApp em formato internacional, só dígitos (258 + número). */
  whatsapp: "60176170951",
  email: "websimples.mz@gmail.com",
  instagram: "@websimples.mz",
} as const;

/** Mensagens pré-preenchidas, por contexto e por idioma. */
const MENSAGENS = {
  pt: {
    geral: "Olá WebSimples! Vi o vosso site e gostaria de falar sobre um projecto.",
    insightzone:
      "Olá WebSimples! Gostaria de ver uma demonstração do InsightZone.",
    conceitoBica:
      "Olá WebSimples! Vi o conceito de Cafetaria & Menu Interativo no vosso site e quero algo parecido para o meu negócio.",
  },
  en: {
    geral: "Hello WebSimples! I saw your site and would like to talk about a project.",
    insightzone: "Hello WebSimples! I'd like to see an InsightZone demo.",
    conceitoBica:
      "Hello WebSimples! I saw the Café & Interactive Menu concept on your site and I want something similar for my business.",
  },
} as const;

export type MensagemKey = keyof (typeof MENSAGENS)["pt"];

/** URL de WhatsApp com a mensagem já preenchida no idioma do visitante. */
export function waUrl(chave: MensagemKey = "geral", locale: Locale = "pt"): string {
  const numero = CONTACTO.whatsapp.replace(/\D/g, "");
  const texto = MENSAGENS[locale][chave];
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export function mailUrl(): string {
  return `mailto:${CONTACTO.email}`;
}
