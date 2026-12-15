import type { SiteContent } from "@/content/site";
import { LogoLockup } from "./Brand";

export function Footer({ c }: { c: SiteContent }) {
  const { rodape } = c;

  return (
    <footer className="border-t border-on-night/16 bg-night-2 pt-[clamp(2.75rem,6vw,4rem)] pb-8 text-on-night/70">
      <div className="mx-auto grid w-full max-w-[1180px] items-start gap-[clamp(1.5rem,4vw,3rem)] px-[clamp(1.25rem,4vw,2.75rem)] min-[981px]:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1fr)]">
        <div>
          <LogoLockup alt={c.ui.marcaAlt} className="w-[150px]" />
          <p className="mt-3.5 text-[0.92rem]">{rodape.frase}</p>
        </div>

        <nav aria-label={rodape.navRotulo} className="flex flex-col gap-2">
          {c.navegacao.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.92rem] no-underline transition-colors hover:text-on-night"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="max-w-[40ch] text-[0.85rem] max-[980px]:col-span-full">
          {rodape.nota}{" "}
          <strong className="font-medium text-on-night">
            {rodape.notaDestaque}
          </strong>
          .
        </p>
      </div>

      <div className="mx-auto mt-[clamp(2rem,4vw,2.75rem)] flex w-full max-w-[1180px] flex-wrap justify-between gap-3 border-t border-on-night/16 px-[clamp(1.25rem,4vw,2.75rem)] pt-5 text-[0.8rem]">
        <p>© {rodape.ano} WebSimples Technology</p>
        <p className="font-mono text-[0.88em]">{rodape.assinatura}</p>
      </div>

      <div className="mx-auto mt-4 w-full max-w-[1180px] px-[clamp(1.25rem,4vw,2.75rem)]">
        <p className="text-[0.72rem] text-on-night/45">
          {rodape.creditos}{" "}
          <a
            href={rodape.creditosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Wikimedia Commons
          </a>{" "}
          ·{" "}
          <a
            href={rodape.creditosLicencaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            CC BY-SA 3.0
          </a>
        </p>
      </div>
    </footer>
  );
}
