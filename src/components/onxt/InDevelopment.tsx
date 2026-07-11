import { useReveal } from "@/hooks/useReveal";

/** Elegant "digital experience in progress" notice — deliberately not "coming soon". */
export function InDevelopment() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-surface py-24 md:py-32">
      <div className="container-onxt">
        <div className="mx-auto max-w-3xl text-center">
          <span data-reveal className="eyebrow justify-center">
            Experiência digital
          </span>
          <p
            data-reveal
            className="mt-8 text-2xl font-light leading-snug tracking-tight text-foreground md:text-3xl"
          >
            Estamos preparando uma experiência digital à altura da excelência da
            ONXT Gestão Condominial.
          </p>
          <p data-reveal className="mt-6 text-base leading-relaxed text-muted-foreground">
            Enquanto finalizamos nosso novo site, nossa equipe já está pronta
            para atender condomínios em Curitiba e região.
          </p>
          <div data-reveal className="mt-10">
            <a href="#contato" className="btn-dark">
              Solicitar Proposta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
