import { useReveal } from "@/hooks/useReveal";
import { WHATSAPP_URL, INSTAGRAM_URL, EMAIL, PHONE_DISPLAY, SITE_DISPLAY } from "./constants";

const CHANNELS = [
  { label: "WhatsApp", value: PHONE_DISPLAY, href: WHATSAPP_URL, external: true },
  { label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { label: "Instagram", value: "@onxtgestao", href: INSTAGRAM_URL, external: true },
  { label: "Site", value: SITE_DISPLAY, href: "https://www.onxt.com.br", external: true },
];

/** Contato — direct channels, no forms, no friction. */
export function Contact() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="contato" ref={ref} className="bg-background py-24 md:py-36">
      <div className="container-onxt">
        <div className="mx-auto max-w-3xl text-center">
          <span data-reveal className="eyebrow justify-center">
            Contato
          </span>
          <h2
            data-reveal
            className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Vamos conversar sobre o seu condomínio.
          </h2>
          <p data-reveal className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Curitiba — Paraná · Atendimento em toda a região metropolitana
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-dark">
              Solicitar Proposta pelo WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} className="btn-outline-dark">
              Enviar e-mail
            </a>
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c) => (
            <a
              key={c.label}
              data-reveal
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="group bg-background p-8 transition-colors duration-300 hover:bg-surface"
            >
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                {c.label}
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground transition-colors group-hover:text-graphite">
                {c.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
