import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ctaBuilding from "@/assets/cta-building.jpg";

gsap.registerPlugin(ScrollTrigger);

/** Big architectural CTA with parallax zoom. */
export function Cta() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector("img"),
        { scale: 1.2 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-cta]"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 60%" },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden py-32 md:py-48">
      <img
        src={ctaBuilding}
        alt="Condomínio de luxo ao entardecer com fachadas de vidro iluminadas"
        width={1920}
        height={1088}
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-110 object-cover"
      />
      <div className="absolute inset-0 bg-foreground/60" />

      <div className="container-onxt relative z-10 text-center">
        <h2
          data-cta
          className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl"
        >
          Seu condomínio merece uma gestão profissional.
        </h2>
        <div data-cta className="mt-10">
          <a href="#contato" className="btn-light">
            Solicitar uma Proposta
          </a>
        </div>
      </div>
    </section>
  );
}
