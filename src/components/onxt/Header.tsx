import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/onxt-logo.png.asset.json";
import logoWhiteAsset from "@/assets/onxt-logo-white.png.asset.json";

const NAV = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Síndicos", href: "#sindicos" },
  { label: "Processo", href: "#processo" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

/**
 * Smart header: transparent over the hero, glass after scroll,
 * hides on scroll-down and reappears on scroll-up.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > 400 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${scrolled || open ? "header-glass" : "bg-transparent"}`}
    >
      <div className="container-onxt flex h-20 items-center justify-between">
        <a
          href="#inicio"
          className="flex items-center transition-opacity duration-500 hover:opacity-80"
          aria-label="ONXT Gestão Condominial — voltar ao início"
        >
          <img
            src={light ? logoWhiteAsset.url : logoAsset.url}
            alt="ONXT Gestão Condominial"
            className="h-14 w-auto md:h-16"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                light ? "text-white/80 hover:text-white" : "text-graphite hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            className={`ml-2 border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
              light
                ? "border-white/40 text-white hover:bg-white hover:text-foreground"
                : "border-foreground text-foreground hover:bg-foreground hover:text-primary-foreground"
            }`}
          >
            Solicitar Proposta
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          <span
            className={`h-px w-6 transition-all duration-300 ${light ? "bg-white" : "bg-foreground"} ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 transition-all duration-300 ${light ? "bg-white" : "bg-foreground"} ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-[max-height] duration-500 ease-out lg:hidden ${
          open ? "max-h-[420px]" : "max-h-0"
        } header-glass`}
      >
        <nav className="container-onxt flex flex-col gap-1 py-6" aria-label="Menu móvel">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm font-semibold uppercase tracking-[0.18em] text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
