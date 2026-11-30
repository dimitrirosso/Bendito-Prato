import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  buildWhatsAppUrl,
  EVENT_CATEGORIES,
  EventCategoryId,
  IMAGES,
} from "../utils/benditoData";
import { EditorialImage } from "./EditorialImage";

export function EventsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<EventCategoryId>("casamentos");
  const activeEvent =
    EVENT_CATEGORIES.find((cat) => cat.id === selectedCategory) ??
    EVENT_CATEGORIES[0];

  const eventQuoteUrl = buildWhatsAppUrl("evento");

  return (
    <section
      id="eventos"
      className="py-20 lg:py-28 bg-[#5C403C] text-[#F6F1E7] border-y border-[#F6F1E7]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#F6F1E7]/15">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#E8B298]">
              Faça seu evento conosco!
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold leading-[1.09] text-[#F6F1E7] [text-wrap:balance]">
              Seu momento especial merece uma experiência à altura.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#F6F1E7]/85">
              Transforme sua celebração em uma experiência inesquecível. Conte
              com o Bendito Prato para fazer parte dos seus momentos especiais.
            </p>
            <a
              href={eventQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F1E7]"
            >
              <span>Quero um orçamento para meu evento</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3 Event Categories + Illustrative Ambiance Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Interactive Event Category List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div
              className="space-y-3"
              role="tablist"
              aria-label="Tipos de eventos atendidos"
            >
              {EVENT_CATEGORIES.map((category, idx) => {
                const isActive = category.id === selectedCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left p-6 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B96C4B] ${
                      isActive
                        ? "bg-[#4A3330] border-[#B96C4B]/70"
                        : "bg-[#F6F1E7]/[0.03] border-[#F6F1E7]/12 hover:border-[#F6F1E7]/30"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-semibold text-[#F6F1E7]">
                        {category.title}
                      </span>
                      <span className="text-xs font-medium text-[#E8B298] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#F6F1E7]/65">
                      {category.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/85">
                      {category.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#F6F1E7]/12 flex flex-wrap items-center justify-between gap-3 text-sm text-[#F6F1E7]/80">
              <span>
                Planejando{" "}
                <strong className="font-medium text-[#F6F1E7]">
                  {activeEvent.title}
                </strong>
                ?
              </span>
              <a
                href={buildWhatsAppUrl("evento", activeEvent.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#E8B298] hover:text-[#F6F1E7] transition-colors whitespace-nowrap"
              >
                <span>Solicitar informações</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Illustrative Event Ambiance Photo (Honestly Labeled) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3">
            <div className="flex-1 min-h-[290px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#F6F1E7]/15 bg-[#4A3330]">
              <EditorialImage
                src={IMAGES.eventos}
                alt="Mesa posta com velas, taças e folhagens em referência ilustrativa de ambientação para eventos"
                className="lg:h-full"
              />
            </div>
            <p className="text-xs text-[#F6F1E7]/65 leading-relaxed">
              Imagem ilustrativa de ambientação para celebrações · Consulte
              nossa equipe pelo WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
