import { useReveal } from "@/hooks/useReveal";

const SERVICES = [
  {
    n: "01",
    title: "Síndico Profissional",
    desc: "Representação técnica e imparcial do condomínio, com dedicação integral e responsabilidade legal.",
  },
  {
    n: "02",
    title: "Gestão Financeira",
    desc: "Orçamentos precisos, controle rigoroso de despesas e previsibilidade financeira para o condomínio.",
  },
  {
    n: "03",
    title: "Prestação de Contas",
    desc: "Relatórios claros, auditáveis e acessíveis a todos os condôminos, a qualquer momento.",
  },
  {
    n: "04",
    title: "Planejamento Estratégico",
    desc: "Visão de longo prazo para obras, manutenções e investimentos que valorizam o patrimônio.",
  },
  {
    n: "05",
    title: "Atendimento Humanizado",
    desc: "Escuta ativa, mediação de conflitos e relacionamento próximo com moradores e colaboradores.",
  },
  {
    n: "06",
    title: "Tecnologia",
    desc: "Plataformas digitais para comunicação, aprovações, boletos e acompanhamento em tempo real.",
  },
  {
    n: "07",
    title: "Compliance",
    desc: "Conformidade legal, trabalhista e fiscal em todas as rotinas — sem exceções e sem riscos.",
  },
  {
    n: "08",
    title: "Valorização Patrimonial",
    desc: "Gestão orientada a resultados que preservam e elevam o valor de cada unidade.",
  },
];

/** Serviços — premium numbered cards revealed on scroll. */
export function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="servicos" ref={ref} className="bg-surface py-24 md:py-36">
      <div className="container-onxt">
        <div className="max-w-2xl">
          <span data-reveal className="eyebrow">
            Serviços
          </span>
          <h2
            data-reveal
            className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Uma gestão completa, do financeiro ao humano.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <article key={s.n} data-reveal className="card-premium group p-8">
              <p className="text-xs font-bold tracking-[0.3em] text-muted-foreground/60">{s.n}</p>
              <h3 className="mt-6 text-lg font-bold leading-snug text-foreground">{s.title}</h3>
              <div className="mt-4 h-px w-8 bg-graphite/30 transition-all duration-500 group-hover:w-16 group-hover:bg-graphite" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
