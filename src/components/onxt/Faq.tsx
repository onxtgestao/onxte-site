import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const FAQS = [
  {
    q: "O que faz um síndico profissional?",
    a: "O síndico profissional assume legalmente a administração do condomínio: finanças, funcionários, manutenções, assembleias, contratos e conformidade legal. Diferente do síndico morador, ele atua com dedicação, técnica e total imparcialidade.",
  },
  {
    q: "Quanto custa contratar a ONXT?",
    a: "O investimento varia conforme o porte e a complexidade do condomínio. Em geral, a economia gerada por uma gestão profissional — renegociação de contratos, redução de inadimplência e prevenção de passivos — supera o valor do honorário.",
  },
  {
    q: "Como é feita a prestação de contas?",
    a: "Relatórios mensais completos, com documentação digitalizada e acesso permanente para condôminos e conselho. Tudo auditável, organizado e disponível em plataforma digital.",
  },
  {
    q: "A ONXT atende condomínios de qual porte?",
    a: "Atendemos condomínios residenciais e comerciais de todos os portes em Curitiba e região metropolitana, com soluções dimensionadas para cada realidade.",
  },
  {
    q: "Como funciona a transição de gestão?",
    a: "Conduzimos um processo estruturado de transição: auditoria de entrada, inventário de documentos e contratos, comunicação com moradores e plano de 90 dias para estabilização completa da gestão.",
  },
];

/** Perguntas Frequentes — minimal accordion with fine rules. */
export function Faq() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="bg-surface py-24 md:py-36">
      <div className="container-onxt grid gap-16 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <span data-reveal className="eyebrow">
            Perguntas Frequentes
          </span>
          <h2
            data-reveal
            className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl"
          >
            Tudo o que você precisa saber.
          </h2>
        </div>

        <div data-reveal className="divide-y divide-border border-y border-border">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-foreground md:text-lg">{f.q}</span>
                  <span
                    className={`relative h-4 w-4 shrink-0 transition-transform duration-500 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-graphite" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-graphite" />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
