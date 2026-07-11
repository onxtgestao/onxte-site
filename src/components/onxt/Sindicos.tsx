import { useReveal } from "@/hooks/useReveal";

const PILLARS = [
  {
    title: "Imparcialidade e técnica",
    desc: "Decisões baseadas em critérios técnicos e no interesse coletivo — nunca em disputas internas.",
  },
  {
    title: "Responsabilidade integral",
    desc: "Assumimos formalmente as obrigações legais, fiscais e administrativas do condomínio.",
  },
  {
    title: "Presença e proximidade",
    desc: "Rotinas de visitas, reuniões estruturadas e canais diretos com moradores e conselho.",
  },
];

/** Síndicos Profissionais — dark statement band. */
export function Sindicos() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="sindicos" ref={ref} className="bg-foreground py-24 md:py-36">
      <div className="container-onxt">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span data-reveal className="eyebrow !text-white/60 before:!bg-white/40">
              Síndicos Profissionais
            </span>
            <h2
              data-reveal
              className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl"
            >
              A liderança que o seu condomínio precisa — sem conflitos de
              interesse.
            </h2>
            <p data-reveal className="mt-8 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              O síndico profissional ONXT combina formação técnica, experiência
              em governança e dedicação exclusiva. O resultado é uma
              administração serena, eficiente e absolutamente transparente.
            </p>
            <div data-reveal className="mt-10">
              <a href="#contato" className="btn-light">
                Conhecer nossos síndicos
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-10">
            {PILLARS.map((p, i) => (
              <div key={p.title} data-reveal className="border-l border-white/15 pl-8">
                <p className="text-xs font-bold tracking-[0.3em] text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
