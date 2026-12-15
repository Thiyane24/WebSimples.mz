import Image from "next/image";
import type { SiteContent } from "@/content/site";
import { PainMicroCard } from "./PainMicroCard";
import { Index } from "./ui";

export function PainStrip({ c }: { c: SiteContent }) {
  const { dor } = c;

  return (
    <section
      aria-labelledby="dor-titulo"
      className="bg-night py-[clamp(3.5rem,8vw,6rem)] text-on-night"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <h2
          id="dor-titulo"
          data-reveal
          className="mb-[clamp(2rem,4vw,3rem)] max-w-[24ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-on-night text-balance"
        >
          {dor.titulo}
        </h2>

        <ol className="grid border-t border-on-night/16 max-[860px]:grid-cols-1 min-[861px]:grid-cols-3">
          {dor.itens.map((item, i) => (
            <li
              key={item.titulo}
              data-reveal
              className={`border-on-night/16 py-6 max-[860px]:border-b max-[860px]:last:border-b-0 min-[861px]:border-r min-[861px]:py-7 min-[861px]:pr-7 min-[861px]:last:border-r-0 min-[861px]:last:pr-0 ${
                i > 0 ? "min-[861px]:pl-7" : ""
              }`}
            >
              <div className="relative mb-3 aspect-16/9 w-full overflow-hidden rounded-[10px] bg-night-2">
                <Image
                  src={item.imagem}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 860px) 92vw, 360px"
                  className="object-cover grayscale-[0.3] contrast-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-night/30 mix-blend-multiply"
                />
              </div>

              <PainMicroCard tipo={i as 0 | 1 | 2} micro={item.micro} />

              <div className="mt-5">
                <Index light>{String(i + 1).padStart(2, "0")}</Index>
                <h3 className="mt-3 mb-2.5 text-[clamp(1.2rem,1.05rem+0.5vw,1.45rem)] text-on-night">
                  {item.titulo}
                </h3>
                <p className="max-w-[36ch] text-[0.94rem] leading-[1.6] text-on-night/70">
                  {item.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
