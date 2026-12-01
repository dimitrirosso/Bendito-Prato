import { ArrowUpRight, Camera, Instagram } from "lucide-react";
import {
  buildWhatsAppUrl,
  IMAGES,
  NAV_LINKS,
  OPENING_HOURS,
  RESTAURANT_INFO,
} from "../utils/benditoData";
import { EditorialImage } from "./EditorialImage";

export function InstagramAndFooter() {
  return (
    <>
      {/* SEÇÃO 09 — INSTAGRAM */}
      <section
        id="instagram"
        className="py-16 lg:py-24 bg-[#F6F1E7] border-t border-[#5C403C]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#B96C4B]">
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{RESTAURANT_INFO.instagramHandle}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                Acompanhe o dia a dia do Bendito Prato.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#292A26]/80">
                Novidades, bastidores da cozinha e os destaques do nosso buffet
                compartilhados diretamente no perfil oficial do Instagram.
              </p>

              <div className="mt-7">
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C403C]"
                >
                  <span>Acompanhe Nosso Instagram</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Honest Editorial Photography Triptych (no simulated fake feed posts) */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
                  <EditorialImage
                    src={IMAGES.realCarnesBuffet}
                    alt="Carnes grelhadas e opções quentes do buffet do Bendito Prato"
                    className="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
                  <EditorialImage
                    src={IMAGES.realIlhaSaladas}
                    alt="Ilha de saladas frescas e variadas do Bendito Prato"
                    className="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
                  <EditorialImage
                    src={IMAGES.realIlhaDoces}
                    alt="Ilha de doces e sobremesas variadas do Bendito Prato"
                    className="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
              <p className="mt-3.5 flex items-center gap-2 text-xs text-[#6E5B56]">
                <Camera
                  className="w-3.5 h-3.5 text-[#B96C4B] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Fotografias reais produzidas e registradas pelo Bendito Prato.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10 — FOOTER */}
      <footer className="bg-[#4A3330] text-[#F6F1E7] border-t border-[#F6F1E7]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F6F1E7]/12">
            {/* Brand Identity */}
            <div className="lg:col-span-4 space-y-3">
              <a
                href="#inicio"
                className="font-display text-2xl font-semibold tracking-tight text-[#F6F1E7]"
              >
                {RESTAURANT_INFO.name}
              </a>
              <p className="text-sm leading-relaxed text-[#F6F1E7]/75 max-w-xs">
                Gastronomia brasileira contemporânea em Cachoeirinha, RS. Buffet
                livre e por quilo no dia a dia e atendimento para eventos
                especiais.
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-medium text-[#F6F1E7]/60">Navegação</p>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#F6F1E7]/85 hover:text-[#B96C4B] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-medium text-[#F6F1E7]/60">Horários</p>
              <ul className="space-y-2 text-sm text-[#F6F1E7]/85">
                {OPENING_HOURS.map((item) => (
                  <li key={item.id} className="flex flex-col">
                    <span className="text-[#F6F1E7]/65 text-xs">
                      {item.label}
                    </span>
                    <span className="tabular-nums">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-medium text-[#F6F1E7]/60">
                Contato e Endereço
              </p>
              <p className="text-sm leading-relaxed text-[#F6F1E7]/85">
                {RESTAURANT_INFO.address}
              </p>
              <div className="space-y-1.5 pt-1 text-sm">
                <div>
                  <a
                    href={buildWhatsAppUrl("geral")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F6F1E7] hover:text-[#B96C4B] transition-colors tabular-nums"
                  >
                    <span>WhatsApp: {RESTAURANT_INFO.phoneDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div>
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F6F1E7] hover:text-[#B96C4B] transition-colors"
                  >
                    <span>Instagram: {RESTAURANT_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F1E7]/60">
            <p>© 2026 Bendito Prato. Todos os direitos reservados.</p>
            <p>Cachoeirinha · Rio Grande do Sul</p>
          </div>
        </div>
      </footer>
    </>
  );
}
