import { useReveal } from "@/hooks/useReveal";

const STEPS = [
  {
    n: "01",
    title: "Diagnóstico",
    desc: "Análise completa da saúde financeira, jurídica e operacional do condomínio. Identificamos riscos, oportunidades e prioridades.",
  },
  {
    n: "02",
    title: "Planejamento",
    desc: "Plano de gestão personalizado, com metas claras, cronograma de ações e orçamento detalhado aprovado em assembleia.",
  },
  {
    n: "03",
    title: "Execução",
    desc: "Implementação disciplinada com acompanhamento semanal, comunicação constante e indicadores em tempo real.",
  },
  {
    n: "04",
    title: "Resultados",
    desc: "Prestação de contas transparente, revisão contínua de processos e evolução mensurável do patrimônio.",
  },
];

/** Nosso Processo — vertical editorial timeline. */
export function Process() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="processo" ref={ref} className="bg-surface py-24 md:py-36">
      <div className="container-onxt">
        <div className="max-w-2xl">
          <span data-reveal className="eyebrow">
            Nosso Processo
          </span>
          <h2
            data-reveal
            className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Método claro. Execução impecável.
          </h2>
        </div>

        <div className="relative mt-20">
          {/* Fine vertical line */}
          <div className="timeline-line absolute left-4 top-0 hidden h-full w-px md:left-1/2 md:block" />

          <div className="space-y-16 md:space-y-24">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                data-reveal
                className={`relative grid gap-6 md:grid-cols-2 md:gap-24 ${
                  i % 2 === 1 ? "md:text-left" : ""
                }`}
              >
                {/* Node */}
                <div className="absolute left-1/2 top-2 hidden h-3 w-3 -translate-x-1/2 rounded-full border border-graphite bg-surface md:block" />

                <div className={i % 2 === 0 ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16"}>
                  <p className="text-5xl font-extrabold tracking-tight text-graphite/20 md:text-6xl">
                    {s.n}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">{s.title}</h3>
                </div>
                <div
                  className={`flex items-center ${
                    i % 2 === 0 ? "md:order-2 md:pl-16" : "md:justify-end md:pr-16 md:text-right"
                  }`}
                >
                  <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
