import { WHATSAPP_URL, INSTAGRAM_URL, EMAIL, PHONE_DISPLAY, SITE_DISPLAY } from "./constants";
import logoAsset from "@/assets/onxt-logo-white.png.asset.json";

/** Rodapé — dark, minimal, institutional. */
export function Footer() {
  return (
    <footer className="bg-foreground py-16 text-white">
      <div className="container-onxt">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <img
              src={logoAsset.url}
              alt="ONXT Gestão Condominial"
              className="h-16 w-auto md:h-20"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Gestão que valoriza. Pessoas que cuidam. Confiança que transforma.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/40">
                Contato
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    WhatsApp · {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-white">
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    Instagram · @onxtgestao
                  </a>
                </li>
                <li>
                  <a href="https://www.onxt.com.br" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    {SITE_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/40">
                Localização
              </p>
              <p className="mt-4 text-sm text-white/70">Curitiba — Paraná</p>
              <p className="mt-1 text-sm text-white/50">Atendimento em toda a região</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} ONXT Gestão Condominial · Síndicos Profissionais
          </p>
          <p className="text-xs text-white/40">Curitiba · Paraná · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
