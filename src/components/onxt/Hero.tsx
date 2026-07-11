import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBuilding from "@/assets/hero-building.jpg";
import { WHATSAPP_URL, INSTAGRAM_URL } from "./constants";

gsap.registerPlugin(ScrollTrigger);

/** Full-screen hero: split layout, parallax image, staged entrance. */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance (after the loader lifts)
      gsap
        .timeline({ delay: 2.2 })
        .fromTo(
          ".hero-line",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" },
        )
        .fromTo(
          ".hero-fade",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
          "-=0.6",
        )
        .fromTo(
          imgRef.current,
          { scale: 1.15 },
          { scale: 1, duration: 2.4, ease: "power2.out" },
          0,
        );

      // Parallax on scroll
      gsap.to(imgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio" ref={sectionRef} className="relative flex min-h-screen bg-foreground">
      {/* Image — right half on desktop, full-bleed backdrop on mobile */}
      <div className="absolute inset-0 overflow-hidden lg:left-[45%]">
        <img
          ref={imgRef}
          src={heroBuilding}
          alt="Edifício residencial contemporâneo de alto padrão em Curitiba"
          width={1344}
          height={1728}
          fetchPriority="high"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/60 to-transparent lg:from-foreground lg:via-foreground/30" />
      </div>

      {/* Content */}
      <div className="container-onxt relative z-10 flex flex-col justify-center pb-24 pt-36">
        <div className="max-w-2xl">
          <div className="overflow-hidden">
            <p className="hero-line text-[0.7rem] font-bold uppercase tracking-[0.4em] text-white/60">
              ONXT · Curitiba — Paraná
            </p>
          </div>

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="block overflow-hidden">
              <span className="hero-line block">Gestão</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block">Condominial</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block text-white/50">de Alto Padrão</span>
            </span>
          </h1>

          <p className="hero-fade mt-8 max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
            Síndicos profissionais dedicados a proteger, organizar e valorizar o
            patrimônio do seu condomínio — com rigor técnico, transparência
            absoluta e atendimento verdadeiramente humano.
          </p>

          <div className="hero-fade mt-12 flex flex-wrap items-center gap-4">
            <a href="#contato" className="btn-light">
              Solicitar Proposta
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/60 underline-offset-8 transition-colors hover:text-white hover:underline"
            >
              @onxtgestao
            </a>
          </div>

          <div className="hero-fade mt-20 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[
              ["Gestão que", "valoriza."],
              ["Pessoas que", "cuidam."],
              ["Confiança que", "transforma."],
            ].map(([a, b]) => (
              <p key={b} className="text-xs leading-relaxed text-white/50">
                {a} <span className="font-semibold text-white">{b}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="h-12 w-px animate-pulse bg-white/30" />
      </div>
    </section>
  );
}
