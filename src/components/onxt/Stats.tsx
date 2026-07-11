import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 98, suffix: "%", label: "Satisfação dos condôminos" },
  { value: 35, suffix: "%", label: "Redução média de inadimplência" },
  { value: 120, suffix: "+", label: "Assembleias conduzidas" },
  { value: 15, suffix: "+", label: "Anos de experiência somada" },
];

/** Indicadores — animated counters triggered on scroll. */
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-counter]").forEach((node) => {
        const target = Number(node.dataset.counter);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 85%" },
          onUpdate: () => {
            node.textContent = String(Math.round(obj.v));
          },
        });
      });
      gsap.fromTo(
        el.querySelectorAll("[data-stat]"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%" },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-y border-border bg-background py-20 md:py-28">
      <div className="container-onxt grid grid-cols-2 gap-12 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} data-stat className="text-center">
            <p className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              <span data-counter={s.value}>0</span>
              <span className="text-graphite">{s.suffix}</span>
            </p>
            <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
