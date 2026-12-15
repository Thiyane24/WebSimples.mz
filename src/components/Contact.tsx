import type { Locale, SiteContent } from "@/content/site";
import { CONTACTO } from "@/lib/contact";
import { BotaoEmail, BotaoWhatsApp, Eyebrow } from "./ui";

export function Contact({ c, locale }: { c: SiteContent; locale: Locale }) {
  const { contacto } = c;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="relative overflow-hidden bg-night py-[clamp(4rem,9vw,7rem)] text-on-night"
    >
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-[clamp(2rem,5vw,4rem)] px-[clamp(1.25rem,4vw,2.75rem)] min-[981px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div data-reveal>
          <Eyebrow light>{contacto.eyebrow}</Eyebrow>
          <h2
            id="contacto-titulo"
            className="max-w-[19ch] text-[clamp(1.85rem,1.25rem+2.1vw,2.9rem)] text-on-night text-balance"
          >
            {contacto.titulo}
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(1rem,0.96rem+0.3vw,1.15rem)] text-on-night/70">
            {contacto.lead}
          </p>
          <p className="mt-6 text-[0.88rem] text-on-night/70">
            {contacto.cidade} · {contacto.instagramRotulo}{" "}
            <span className="font-medium text-on-night">{CONTACTO.instagram}</span>
          </p>
        </div>

        <div data-reveal className="flex flex-col items-stretch gap-3.5">
          <BotaoWhatsApp
            mensagem="geral"
            locale={locale}
            tamanho="xl"
            className="w-full"
          >
            {contacto.ctaWhatsapp}
          </BotaoWhatsApp>
          <BotaoEmail className="w-full">{CONTACTO.email}</BotaoEmail>
        </div>
      </div>
    </section>
  );
}
