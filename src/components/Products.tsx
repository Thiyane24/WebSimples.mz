import type { Locale, SiteContent } from "@/content/site";
import { BotaoWhatsApp, Eyebrow, Tag } from "./ui";

export function Products({ c, locale }: { c: SiteContent; locale: Locale }) {
  const { produtos } = c;
  const iz = produtos.insightzone;

  return (
    <section
      id="produtos"
      aria-labelledby="produtos-titulo"
      className="border-y border-ink/14 bg-paper-2 py-[clamp(4rem,9vw,7.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <div data-reveal className="mb-[clamp(2rem,4.5vw,3.25rem)]">
          <Eyebrow>{produtos.eyebrow}</Eyebrow>
          <h2
            id="produtos-titulo"
            className="max-w-[19ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-balance"
          >
            {produtos.titulo}
          </h2>
          <p className="mt-4 max-w-[56ch] text-ink-soft">{produtos.lead}</p>
        </div>

        <article
          data-reveal
          className="grid gap-[clamp(1.75rem,4vw,3rem)] rounded-[14px] border border-ink/28 border-l-4 border-l-signal bg-paper p-[clamp(1.5rem,3.5vw,2.5rem)] min-[981px]:grid-cols-[minmax(0,1.55fr)_minmax(0,0.85fr)]"
        >
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Tag variante="disponivel">{iz.etiquetaDisponivel}</Tag>
              <Tag variante="proprio">{iz.etiquetaProprio}</Tag>
            </div>

            <h3 className="text-[clamp(1.75rem,1.35rem+1.6vw,2.5rem)] font-extrabold tracking-[-0.03em]">
              {iz.nome}
            </h3>
            <p className="mt-1.5 font-display text-[clamp(1.05rem,1rem+0.35vw,1.25rem)] font-semibold text-signal-ink">
              {iz.tagline}
            </p>
            <p className="mt-4 max-w-[58ch] text-ink-soft">{iz.texto}</p>

            <ul className="mt-[1.35rem] grid gap-2.5 min-[561px]:grid-cols-2 min-[561px]:gap-x-6">
              {iz.funcionalidades.map((item) => (
                <li
                  key={item}
                  className="relative pl-[1.35rem] text-[0.95rem] before:absolute before:top-[0.58em] before:left-0 before:size-[7px] before:rounded-full before:border-2 before:border-signal"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4 gap-x-6">
              <BotaoWhatsApp mensagem="insightzone" locale={locale}>
                {iz.cta}
              </BotaoWhatsApp>
              <span className="text-[0.9rem] text-muted">
                {iz.precoPrefixo}{" "}
                <strong className="font-semibold text-ink">
                  {iz.precoValor}
                </strong>
              </span>
            </div>
          </div>

          <aside
            aria-label={iz.ariaComoUsa}
            className="flex flex-col justify-center border-t border-ink/14 pt-6 min-[981px]:border-t-0 min-[981px]:border-l min-[981px]:pt-0 min-[981px]:pl-[clamp(1.25rem,3vw,2.25rem)]"
          >
            <p className="mb-4 font-mono text-[0.72rem] uppercase tracking-[0.09em] text-muted">
              {iz.comoUsaTitulo}
            </p>
            <ol className="flex flex-col gap-4">
              {iz.comoUsa.map((passo, i) => (
                <li
                  key={passo}
                  className="grid grid-cols-[1.9rem_1fr] items-start gap-3 text-[0.94rem] leading-[1.45]"
                >
                  <span className="grid size-[1.9rem] place-items-center rounded-full border-[1.5px] border-signal font-mono text-[0.74rem] font-medium text-signal-ink">
                    {i + 1}
                  </span>
                  {passo}
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-ink/14 pt-4 text-[0.84rem] text-muted">
              {iz.nota}
            </p>
          </aside>
        </article>
      </div>
    </section>
  );
}
