import { ArrowUpRight, Camera } from "lucide-react";
import {
  buildWhatsAppUrl,
  EXPERIENCE_FEATURES,
  IMAGES,
  MENU_HIGHLIGHTS,
  WEEKLY_SPECIALS,
} from "../utils/benditoData";
import { EditorialImage } from "./EditorialImage";

export function HighlightsAndExperience() {
  return (
    <>
      {/* SEÇÃO 04 — DESTAQUES DO CARDÁPIO */}
      <section id="destaques" className="py-16 lg:py-24 bg-[#F6F1E7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-[#5C403C]/12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B96C4B]">
                Destaques do cardápio
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                Preparos que conquistam à primeira visita.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#292A26]/75 max-w-md">
              Seleção de pratos e sobremesa que traduzem o cuidado do Bendito
              Prato em cada etapa da refeição.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {MENU_HIGHLIGHTS.map((item) => (
              <article key={item.id} className="group flex flex-col">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#6E5B56]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#5C403C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#292A26]/80">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 pt-4 border-t border-[#5C403C]/10 flex items-center gap-2 text-xs text-[#6E5B56]">
            <Camera
              className="w-3.5 h-3.5 text-[#B96C4B] shrink-0"
              aria-hidden="true"
            />
            <span>
              Fotografias reais registradas no Bendito Prato — pratos e ilhas
              servidos diariamente no restaurante.
            </span>
          </p>
        </div>
      </section>

      {/* NOVA SEÇÃO — DIAS DE SABOR */}
      <section
        id="dias-de-sabor"
        className="py-16 lg:py-24 bg-[#EDE6D8]/55 border-t border-[#5C403C]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-[#5C403C]/12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B96C4B]">
                Programação da semana
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                Dias de Sabor.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#292A26]/75 max-w-md">
              Uma programação especial para cada dia, levando ainda mais
              variedade e novidade ao nosso buffet.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {WEEKLY_SPECIALS.map((item) => (
              <article key={item.id} className="group flex flex-col">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#F6F1E7]">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#6E5B56]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#5C403C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#292A26]/80">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 pt-4 border-t border-[#5C403C]/10 flex items-center gap-2 text-xs text-[#6E5B56]">
            <Camera
              className="w-3.5 h-3.5 text-[#B96C4B] shrink-0"
              aria-hidden="true"
            />
            <span>
              Fotografias reais registradas no Bendito Prato — preparos da nossa
              programação semanal.
            </span>
          </p>
        </div>
      </section>

      {/* SEÇÃO 05 — UMA EXPERIÊNCIA COMPLETA */}
      <section
        id="experiencia"
        className="py-16 lg:py-24 bg-[#F6F1E7] border-t border-[#5C403C]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#B96C4B]">
                  O restaurante
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                  Uma experiência completa para o seu almoço.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#292A26]/80">
                  Do salão pensado para acolher com conforto à diversidade
                  servida no buffet, cada detalhe convida você a fazer uma pausa
                  agradável em Cachoeirinha.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 pt-6 border-t border-[#5C403C]/12">
                  {EXPERIENCE_FEATURES.map((feature, index) => (
                    <div key={feature} className="flex items-baseline gap-2.5">
                      <span className="text-xs font-medium text-[#B96C4B] tabular-nums">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#5C403C]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#5C403C]/12">
                <a
                  href={buildWhatsAppUrl("geral")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#5C403C] hover:text-[#B96C4B] transition-colors"
                >
                  <span>Entre em contato com nossa equipe</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-3">
              <div className="flex-1 min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
                <EditorialImage
                  src={IMAGES.interior}
                  alt="Salão interno amplo e acolhedor do Bendito Prato com mesas postas, detalhes em madeira e mezanino"
                  className="lg:h-full"
                />
              </div>
              <p className="flex items-center gap-2 text-xs text-[#6E5B56]">
                <Camera
                  className="w-3.5 h-3.5 text-[#B96C4B] shrink-0"
                  aria-hidden="true"
                />
                <span>Fotografia real do salão interno do Bendito Prato.</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
