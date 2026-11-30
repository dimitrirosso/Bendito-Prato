import { ArrowDownRight, ArrowUpRight, Star } from "lucide-react";
import {
  buildWhatsAppUrl,
  IMAGES,
  RESTAURANT_INFO,
} from "../utils/benditoData";
import { EditorialImage } from "./EditorialImage";

export function HeroSection() {
  const whatsappGeneralUrl = buildWhatsAppUrl("geral");

  return (
    <section id="inicio" className="bg-[#F6F1E7] border-b border-[#5C403C]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-10 lg:pt-14 lg:pb-12">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typography & Primary Conversion */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 hero-fade-in">
            <div>
              {/* Unboxed Editorial Metadata */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-[#5C403C]">
                <span className="inline-flex items-center gap-1 tabular-nums whitespace-nowrap">
                  <Star
                    className="w-3.5 h-3.5 fill-[#B96C4B] text-[#B96C4B]"
                    aria-hidden="true"
                  />
                  {RESTAURANT_INFO.googleRating} no Google
                </span>
                <span aria-hidden="true" className="text-[#6E5B56]">
                  ·
                </span>
                <span className="tabular-nums text-[#292A26]/75 whitespace-nowrap">
                  {RESTAURANT_INFO.reviewCount} avaliações
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline text-[#6E5B56]"
                >
                  ·
                </span>
                <span className="hidden sm:inline text-[#292A26]/75 whitespace-nowrap">
                  Cachoeirinha, RS
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-semibold leading-[1.07] tracking-tight text-[#5C403C] [text-wrap:balance]">
                Boa comida transforma qualquer momento.
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#292A26]/85 max-w-xl">
                Uma experiência gastronômica com sabores brasileiros, variedade
                e aquele cuidado que faz cada refeição especial.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#5C403C]/12">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href="#buffet"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C403C]"
                >
                  <span>Conheça Nosso Buffet</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#5C403C] bg-transparent border border-[#5C403C]/30 hover:border-[#5C403C] hover:bg-[#5C403C]/5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B96C4B]"
                >
                  <span>Fale Conosco</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#6E5B56] tabular-nums">
                {RESTAURANT_INFO.segment} · Cachoeirinha, RS ·{" "}
                {RESTAURANT_INFO.priceRange}
              </p>
            </div>
          </div>

          {/* Right Column: Dominant Gastronomy Visual */}
          <div className="lg:col-span-6 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8] hero-fade-in">
            <EditorialImage
              src={IMAGES.hero}
              alt="Mesa posta no Bendito Prato com carnes grelhadas, saladas frescas e acompanhamentos brasileiros"
              priority
              className="lg:h-full"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Hospitality Summary Strip */}
        <div className="mt-10 pt-8 border-t border-[#5C403C]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-[#6E5B56]">
              Segunda a sexta-feira
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-[#5C403C] tabular-nums">
              11h15 às 14h15
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6E5B56]">Sábados</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#5C403C] tabular-nums">
              11h30 às 14h30
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6E5B56]">
              Atendimento diário
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-[#5C403C]">
              Buffet livre e por quilo
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6E5B56]">Celebrações</p>
            <a
              href="#eventos"
              className="mt-1 inline-flex items-center gap-1.5 font-display text-xl font-semibold text-[#B96C4B] hover:text-[#9F583A] transition-colors"
            >
              <span>Faça seu evento conosco</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
