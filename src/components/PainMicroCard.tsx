import { MessageCircle } from "lucide-react";
import type { Dor } from "@/content/site";

/**
 * Micro-interface que substitui a fotografia em cada cartão da banda da dor.
 * O mesmo alabastro do herói mantém a família visual coerente.
 */
export function PainMicroCard({
  tipo,
  micro,
}: {
  tipo: 0 | 1 | 2;
  micro: Dor["micro"];
}) {
  if (tipo === 0) {
    return (
      <div className="min-h-[132px] rounded-[10px] border border-ink/10 bg-paper p-3 text-ink">
        <div className="flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-full bg-ink text-paper">
            <MessageCircle className="size-2.5 fill-current" />
          </span>
          <span className="font-mono text-[0.55rem] uppercase tracking-wider text-muted">
            {micro.titulo}
          </span>
        </div>
        <p className="mt-2 max-w-[86%] rounded-[8px] rounded-tl-[2px] bg-paper-2 px-2.5 py-2 text-[0.72rem] leading-snug">
          {micro.mensagem}
        </p>
        <span className="mt-2.5 inline-flex rounded-full border border-signal/40 bg-signal/10 px-2 py-0.5 font-mono text-[0.58rem] font-medium text-signal-ink">
          {micro.etiqueta}
        </span>
        <p className="mt-2 font-mono text-[0.56rem] text-muted">{micro.extra}</p>
      </div>
    );
  }

  if (tipo === 1) {
    return (
      <div className="min-h-[132px] rounded-[10px] border border-ink/10 bg-paper p-3 text-ink">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[0.55rem] uppercase tracking-wider text-muted">
            {micro.titulo}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-signal/40 bg-signal/10 px-2 py-0.5 font-mono text-[0.58rem] text-signal-ink">
            <span aria-hidden="true" className="size-1 rounded-full bg-signal" />
            {micro.etiqueta}
          </span>
        </div>
        <p className="mt-3 text-[0.74rem] font-medium">{micro.mensagem}</p>
        <div
          aria-hidden="true"
          className="mt-2 flex items-end gap-1 border-t border-ink/10 pt-2"
        >
          <span className="h-5 w-[14%] rounded-[2px] bg-ink/15" />
          <span className="h-5 w-[14%] rounded-[2px] bg-ink/15" />
          <span className="h-5 w-[14%] rounded-[2px] bg-signal" />
          <span className="font-display text-[0.9rem] leading-none font-extrabold">
            02
          </span>
        </div>
        <p className="mt-2 font-mono text-[0.56rem] text-muted">{micro.extra}</p>
      </div>
    );
  }

  return (
    <div className="min-h-[132px] rounded-[10px] border border-ink/10 bg-paper p-3 text-ink">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[0.55rem] uppercase tracking-wider text-muted">
          {micro.titulo}
        </span>
        <span className="rounded-full border border-signal/40 bg-signal/10 px-2 py-0.5 font-mono text-[0.58rem] text-signal-ink">
          {micro.etiqueta}
        </span>
      </div>

      <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-1.5">
        <span className="h-6 rounded-[3px] border border-ink/15 bg-paper-2" />
        <span className="h-4 translate-y-1 rounded-[3px] border border-ink/10 bg-paper" />
        <span className="h-7 -translate-y-0.5 rounded-[3px] border border-ink/12 bg-paper-2" />
        <span className="h-[18px] rounded-[3px] border border-ink/12 bg-paper" />
        <span className="h-[26px] rounded-[3px] border border-ink/15 bg-paper-2" />
        <span className="h-5 translate-y-0.5 rounded-[3px] border border-ink/10 bg-paper" />
      </div>

      <p className="mt-2 truncate font-mono text-[0.6rem] text-muted">
        {micro.mensagem}
      </p>

      <div className="mt-2 flex items-center gap-2 rounded-[6px] border border-wa/30 bg-wa/8 px-2 py-1.5">
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-wa" />
        <span className="font-display text-[0.78rem] font-bold text-ink">
          {micro.extra}
        </span>
      </div>
    </div>
  );
}
