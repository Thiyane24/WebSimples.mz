import type { SiteContent } from "@/content/site";
import { Eyebrow, Index } from "./ui";

export function Process({ c }: { c: SiteContent }) {
  const { processo } = c;

  return (
    <section
      id="processo"
      aria-labelledby="processo-titulo"
      className="py-[clamp(4rem,9vw,7.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <div data-reveal className="mb-[clamp(2rem,4.5vw,3.25rem)]">
          <Eyebrow>{processo.eyebrow}</Eyebrow>
          <h2
            id="processo-titulo"
            className="max-w-[19ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-balance"
          >
            {processo.titulo}
          </h2>
        </div>

        <div className="relative pt-10">
          {/* traço de circuito, só no desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-[80px] w-full overflow-visible max-[860px]:hidden"
          >
            <path className="trace-line" d="M40 40 H360 L400 12 H760 L800 40 H1160" />
          </svg>

          <ol className="relative grid gap-[clamp(1.5rem,3.5vw,2.75rem)] max-[860px]:grid-cols-1 min-[861px]:grid-cols-3">
            {processo.itens.map((passo, i) => (
              <li
                key={passo.titulo}
                data-reveal
                className="relative pl-8 min-[861px]:pt-10 min-[861px]:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-0 size-[14px] rounded-full border-[2.5px] border-signal bg-paper min-[861px]:-top-10 min-[861px]:left-0 min-[861px]:translate-y-[29px]"
                />
                <Index>{String(i + 1).padStart(2, "0")}</Index>
                <h3 className="mt-3 mb-2.5 text-[clamp(1.25rem,1.1rem+0.6vw,1.55rem)]">
                  {passo.titulo}
                </h3>
                <p className="max-w-[34ch] text-[0.96rem] text-ink-soft">
                  {passo.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
