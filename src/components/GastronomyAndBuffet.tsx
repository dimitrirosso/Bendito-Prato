import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  buildWhatsAppUrl,
  GASTRONOMY_PILLARS,
  IMAGES,
  SERVICE_MODES,
  ServiceModeId,
} from "../utils/benditoData";
import { EditorialImage } from "./EditorialImage";

export function GastronomyAndBuffet() {
  const [selectedMode, setSelectedMode] = useState<ServiceModeId>("local");
  const activeServiceMode =
    SERVICE_MODES.find((mode) => mode.id === selectedMode) ?? SERVICE_MODES[0];

  return (
    <>
      {/* SEÇÃO 02 — NOSSA GASTRONOMIA */}
      <section id="gastronomia" className="py-16 lg:py-24 bg-[#F6F1E7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Editorial Visual */}
            <div className="lg:col-span-5 min-h-[320px] lg:min-h-[500px] rounded-xl overflow-hidden border border-[#5C403C]/12 bg-[#EDE6D8]">
              <EditorialImage
                src={IMAGES.buffetSaladas}
                alt="Bancada do buffet com tigelas de cerâmica, saladas frescas e acompanhamentos variados"
                className="lg:h-full"
              />
            </div>

            {/* Editorial Copy + Numbered Gastronomy Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#B96C4B]">
                  Nossa gastronomia
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                  Sabores que fazem bem ao dia.
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#292A26]/80 max-w-2xl">
                  No Bendito Prato, cada refeição é pensada para unir a
                  familiaridade da comida brasileira com frescor, equilíbrio e
                  variedade na medida certa para a sua rotina.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-[#5C403C]/12">
                {GASTRONOMY_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-1.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-medium text-[#B96C4B] tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#5C403C]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#292A26]/75">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 03 — BUFFET LIVRE E POR QUILO */}
      <section
        id="buffet"
        className="py-16 lg:py-24 bg-[#EDE6D8]/65 border-y border-[#5C403C]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B96C4B]">
              Modalidades de buffet
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
              Você escolhe como aproveitar.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#292A26]/80">
              Duas formas práticas de saborear nosso buffet completo, pensadas
              para acompanhar o seu apetite e o ritmo do seu dia.
            </p>
          </div>

          {/* Side-by-Side Comparison of the 2 Buffet Modalities */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <article className="bg-[#F6F1E7] rounded-xl p-7 sm:p-9 border border-[#5C403C]/12 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6E5B56] tabular-nums">
                  Opção 01 · Liberdade à mesa
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#5C403C]">
                  Buffet livre
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#292A26]/80">
                  Ideal para quem deseja explorar todas as opções do dia com
                  tranquilidade, combinando saladas, pratos quentes, carnes e
                  acompanhamentos à vontade.
                </p>
              </div>
              <ul className="mt-6 pt-6 border-t border-[#5C403C]/10 space-y-2.5 text-sm text-[#292A26]/80">
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#5C403C] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Acesso completo às estações do buffet do dia</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#5C403C] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Excelente escolha para almoços sem pressa no local
                  </span>
                </li>
              </ul>
            </article>

            <article className="bg-[#5C403C] text-[#F6F1E7] rounded-xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#F6F1E7]/70 tabular-nums">
                  Opção 02 · Na medida do seu prato
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F6F1E7]">
                  Buffet por quilo
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#F6F1E7]/85">
                  Perfeito para quem prefere montar o prato na proporção exata
                  do momento, com liberdade para escolher seus favoritos entre
                  carnes, saladas e guarnições.
                </p>
              </div>
              <ul className="mt-6 pt-6 border-t border-[#F6F1E7]/15 space-y-2.5 text-sm text-[#F6F1E7]/85">
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#E8B298] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Praticidade para refeições equilibradas no dia a dia
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#E8B298] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Consulte valores e condições diretamente com a equipe
                  </span>
                </li>
              </ul>
            </article>
          </div>

          {/* Interactive Service Modes Selector (Refeição no local / Entrega) */}
          <div className="mt-10 bg-[#F6F1E7] rounded-xl p-6 sm:p-8 border border-[#5C403C]/12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <p className="text-sm font-medium text-[#6E5B56]">
                  Como prefere ser atendido
                </p>
                <div
                  role="tablist"
                  aria-label="Modalidades de atendimento"
                  className="mt-3 inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#EDE6D8] rounded-lg"
                >
                  {SERVICE_MODES.map((mode) => {
                    const isActive = mode.id === selectedMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedMode(mode.id)}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B96C4B] ${
                          isActive
                            ? "bg-[#5C403C] text-[#F6F1E7]"
                            : "text-[#292A26]/80 hover:text-[#5C403C]"
                        }`}
                      >
                        {mode.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:max-w-md flex-1">
                <h3 className="font-display text-xl font-semibold text-[#5C403C]">
                  {activeServiceMode.summary}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292A26]/80">
                  {activeServiceMode.detail}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={buildWhatsAppUrl(activeServiceMode.intent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C403C]"
                >
                  <span>{activeServiceMode.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
