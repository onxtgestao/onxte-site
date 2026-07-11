import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReveal } from "@/hooks/useReveal";
import aboutBuilding from "@/assets/about-building.jpg";

gsap.registerPlugin(ScrollTrigger);

/** Quem Somos — editorial split with parallax detail photograph. */
export function About() {
  const ref = useReveal<HTMLElement>();
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = imgWrapRef.current;
    if (!wrap) return;
    const img = wrap.querySelector("img");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="quem-somos" ref={ref} className="bg-background py-24 md:py-36">
      <div className="container-onxt grid items-center gap-16 lg:grid-cols-2">
        <div>
          <span data-reveal className="eyebrow">
            Quem Somos
          </span>
          <h2
            data-reveal
            className="mt-8 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Referência em gestão condominial no Paraná.
          </h2>
          <p data-reveal className="mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">
            A ONXT nasceu para elevar o padrão da administração condominial.
            Unimos síndicos profissionais, tecnologia e processos rigorosos de
            governança para entregar aos condomínios o que há de mais avançado
            em gestão — com a proximidade e o cuidado que cada comunidade
            merece.
          </p>
          <p data-reveal className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Atuamos em Curitiba e região com um compromisso inegociável:
            transparência total, contas impecáveis e valorização contínua do
            patrimônio de cada condômino.
          </p>
          <div data-reveal className="mt-10 flex gap-12 border-t border-border pt-8">
            <div>
              <p className="text-3xl font-extrabold text-foreground">100%</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Transparência
              </p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-foreground">24/7</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Disponibilidade
              </p>
            </div>
          </div>
        </div>

        <div data-reveal ref={imgWrapRef} className="relative overflow-hidden">
          <img
            src={aboutBuilding}
            alt="Detalhe arquitetônico de edifício contemporâneo de alto padrão"
            width={1200}
            height={1504}
            loading="lazy"
            className="h-[480px] w-full scale-110 object-cover md:h-[620px]"
          />
        </div>
      </div>
    </section>
  );
}
