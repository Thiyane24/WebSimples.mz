import type { ReactNode } from "react";
import { Mail, MessageCircle } from "lucide-react";
import type { Locale } from "@/content/site";
import { mailUrl, waUrl, type MensagemKey } from "@/lib/contact";
import { Node } from "./icons";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

/* ---------- etiqueta de secção ---------- */
export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-[1.35rem] inline-flex items-center gap-2.5 font-mono text-[0.78rem] uppercase tracking-[0.06em] ${
        light ? "text-on-night/70" : "text-muted"
      }`}
    >
      <Node />
      {children}
    </p>
  );
}

/* ---------- índice numérico (01, 02, …) ---------- */
export function Index({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`font-mono text-[0.78rem] tracking-[0.08em] ${
        light ? "text-signal-on-night" : "text-signal"
      }`}
    >
      {children}
    </span>
  );
}

/* ---------- botões ---------- */
type Variante = "wa" | "escura" | "glass" | "ghost" | "claro";
type Tamanho = "sm" | "md" | "lg" | "xl";

export function BotaoWhatsApp({
  mensagem = "geral",
  locale = "pt",
  variante = "wa",
  tamanho = "md",
  className,
  children,
}: {
  mensagem?: MensagemKey;
  locale?: Locale;
  variante?: Variante;
  tamanho?: Tamanho;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button asChild variant={variante} size={tamanho} className={className}>
      <a
        href={waUrl(mensagem, locale)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="size-[1.15em] shrink-0 fill-current" />
        {children}
      </a>
    </Button>
  );
}

export function BotaoEmail({
  tamanho = "xl",
  className,
  children,
}: {
  tamanho?: Tamanho;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button asChild variant="claro" size={tamanho} className={className}>
      <a href={mailUrl()}>
        <Mail className="size-[1.15em] shrink-0" />
        {children}
      </a>
    </Button>
  );
}

export function BotaoLink({
  href,
  tamanho = "lg",
  className,
  children,
}: {
  href: string;
  tamanho?: Tamanho;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button asChild variant="ghost" size={tamanho} className={className}>
      <a href={href}>{children}</a>
    </Button>
  );
}

/* ---------- etiquetas de estado ---------- */
export function Tag({
  children,
  variante = "neutra",
}: {
  children: ReactNode;
  variante?: "neutra" | "proprio" | "disponivel";
}) {
  return (
    <Badge variant={variante}>
      {variante === "disponivel" ? (
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      ) : null}
      {children}
    </Badge>
  );
}
