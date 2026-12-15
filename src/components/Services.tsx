import type { SiteContent } from "@/content/site";
import { Eyebrow, Index } from "./ui";

export function Services({ c }: { c: SiteContent }) {
  const { servicos } = c;

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="py-[clamp(4rem,9vw,7.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <div data-reveal className="mb-[clamp(2rem,4.5vw,3.25rem)]">
          <Eyebrow>{servicos.eyebrow}</Eyebrow>
          <h2
            id="servicos-titulo"
            className="max-w-[19ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-balance"
          >
            {servicos.titulo}
          </h2>
        </div>

        <ul className="border-t border-ink/28">
          {servicos.itens.map((servico, i) => (
            <li
              key={servico.titulo}
              data-reveal
              className="group grid gap-3 border-b border-ink/14 py-[clamp(1.6rem,3vw,2.3rem)] transition-colors duration-300 hover:bg-paper-2 max-[860px]:grid-cols-1 min-[861px]:grid-cols-[4.5rem_minmax(0,1.25fr)_minmax(0,1fr)] min-[861px]:items-start min-[861px]:gap-6"
            >
              <Index>{String(i + 1).padStart(2, "0")}</Index>

              <div>
                <h3 className="text-[clamp(1.35rem,1.15rem+0.8vw,1.8rem)] transition-colors duration-200 group-hover:text-signal-ink">
                  {servico.titulo}
                </h3>
                <p className="mt-2.5 max-w-[44ch] text-ink-soft">
                  {servico.texto}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 pt-1">
                {servico.entregas.map((entrega) => (
                  <li
                    key={entrega}
                    className="rounded-full border border-ink/28 px-2.5 py-1.5 font-mono text-[0.72rem] tracking-[0.03em] whitespace-nowrap text-ink-soft"
                  >
                    {entrega}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p
          data-reveal
          className="mt-[clamp(2rem,4vw,3rem)] max-w-[62ch] border-t border-ink/14 pt-6 text-muted"
        >
          {servicos.nota.antes}{" "}
          <a
            href="#contacto"
            className="text-signal-ink underline decoration-[1.5px] underline-offset-3 transition-colors hover:text-ink"
          >
            {servicos.nota.link}
          </a>{" "}
          {servicos.nota.depois}
        </p>
      </div>
    </section>
  );
}
