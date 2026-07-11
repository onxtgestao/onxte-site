import { useReveal } from "@/hooks/useReveal";

const REASONS = [
  {
    title: "Padrão de excelência",
    desc: "Processos inspirados nas melhores práticas de governança corporativa, aplicados ao universo condominial.",
  },
  {
    title: "Transparência radical",
    desc: "Cada centavo documentado. Cada decisão justificada. Cada relatório acessível.",
  },
  {
    title: "Time multidisciplinar",
    desc: "Especialistas em finanças, direito condominial, engenharia de manutenção e relacionamento.",
  },
  {
    title: "Resultados mensuráveis",
    desc: "Redução de inadimplência, otimização de contratos e valorização comprovada do patrimônio.",
  },
];

/** Por que escolher a ONXT — refined two-column list. */
export function WhyOnxt() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-background py-24 md:py-36">
      <div className="container-onxt">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span data-reveal className="eyebrow">
              Por que a ONXT
            </span>
            <h2
              data-reveal
              className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl"
            >
              Escolher bem quem administra é a decisão que mais valoriza o seu
              condomínio.
            </h2>
          </div>

          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {REASONS.map((r) => (
              <div key={r.title} data-reveal className="border-t border-border pt-6">
                <h3 className="text-lg font-bold text-foreground">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
