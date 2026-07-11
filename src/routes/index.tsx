import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { Loader } from "@/components/onxt/Loader";
import { CustomCursor } from "@/components/onxt/CustomCursor";
import { Header } from "@/components/onxt/Header";
import { Hero } from "@/components/onxt/Hero";
import { InDevelopment } from "@/components/onxt/InDevelopment";
import { About } from "@/components/onxt/About";
import { Services } from "@/components/onxt/Services";
import { Sindicos } from "@/components/onxt/Sindicos";
import { WhyOnxt } from "@/components/onxt/WhyOnxt";
import { Process } from "@/components/onxt/Process";
import { Stats } from "@/components/onxt/Stats";
import { Faq } from "@/components/onxt/Faq";
import { Cta } from "@/components/onxt/Cta";
import { Contact } from "@/components/onxt/Contact";
import { Footer } from "@/components/onxt/Footer";
import { BackToTop } from "@/components/onxt/BackToTop";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ONXT Gestão Condominial | Síndicos Profissionais em Curitiba" },
      {
        name: "description",
        content:
          "Gestão condominial de alto padrão em Curitiba. Síndicos profissionais, transparência total e valorização do seu patrimônio. Solicite uma proposta.",
      },
      { property: "og:title", content: "ONXT Gestão Condominial | Síndicos Profissionais" },
      {
        property: "og:description",
        content:
          "Gestão que valoriza. Pessoas que cuidam. Confiança que transforma. Síndicos profissionais em Curitiba — PR.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "ONXT Gestão Condominial",
          alternateName: "ONXT Síndicos Profissionais",
          description:
            "Gestão condominial de alto padrão e síndicos profissionais em Curitiba, Paraná.",
          slogan: "Gestão que valoriza. Pessoas que cuidam. Confiança que transforma.",
          telephone: "+55-41-98796-8554",
          email: "contato@onxt.com.br",
          url: "https://www.onxt.com.br",
          sameAs: ["https://instagram.com/onxtgestao"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Curitiba",
            addressRegion: "PR",
            addressCountry: "BR",
          },
          areaServed: { "@type": "City", name: "Curitiba" },
          priceRange: "$$",
        }),
      },
    ],
  }),
});

function Index() {
  // Lenis smooth scroll wired into GSAP's ticker + smooth anchor navigation.
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchors
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -72, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Loader />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <InDevelopment />
        <About />
        <Services />
        <Sindicos />
        <WhyOnxt />
        <Process />
        <Stats />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
