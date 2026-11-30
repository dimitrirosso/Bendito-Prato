import { ArrowUpRight, Clock, MapPin, Phone, Star } from "lucide-react";
import {
  buildWhatsAppUrl,
  getSaoPauloOperatingStatus,
  GOOGLE_REVIEWS,
  OPENING_HOURS,
  RESTAURANT_INFO,
} from "../utils/benditoData";

export function ReviewsAndLocation() {
  const status = getSaoPauloOperatingStatus();

  return (
    <>
      {/* SEÇÃO 07 — AVALIAÇÕES DOS CLIENTES */}
      <section id="avaliacoes" className="py-16 lg:py-24 bg-[#F6F1E7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[#5C403C]/12">
            <div>
              <p className="text-sm font-medium text-[#B96C4B]">
                Reputação no Google
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                Quem experimenta, recomenda.
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-[#5C403C]">
                    {RESTAURANT_INFO.googleRating}
                  </span>
                  <span className="text-base text-[#6E5B56]">/ 5</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#292A26]/75 tabular-nums">
                  {RESTAURANT_INFO.reviewCount} avaliações no Google
                </p>
              </div>
              <div
                className="flex items-center gap-1"
                aria-label="Avaliação de 4,7 de 5 estrelas"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= 5
                        ? "fill-[#B96C4B] text-[#B96C4B]"
                        : "text-[#6E5B56]/40"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Real Provided Reviews Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {GOOGLE_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#EDE6D8]/55 rounded-xl p-7 sm:p-8 border border-[#5C403C]/12 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-4"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-[#B96C4B] text-[#B96C4B]"
                      />
                    ))}
                  </div>
                  <p className="font-display text-xl leading-snug text-[#5C403C]">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#5C403C]/10 text-xs font-medium text-[#6E5B56]">
                  {review.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 08 — HORÁRIOS E LOCALIZAÇÃO */}
      <section
        id="horarios"
        className="py-16 lg:py-24 bg-[#EDE6D8]/65 border-t border-[#5C403C]/12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Operating Hours, Address, Phone & CTAs */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-sm font-medium text-[#B96C4B]">
                  Horários e localização
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.12] text-[#5C403C] [text-wrap:balance]">
                  Visite o Bendito Prato em Cachoeirinha.
                </h2>

                <div className="mt-5 py-3 px-4 rounded-lg bg-[#F6F1E7] border border-[#5C403C]/12">
                  <p className="text-sm font-medium text-[#5C403C]">
                    {status.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5B56] tabular-nums">
                    {status.detail}
                  </p>
                </div>

                {/* Hours List */}
                <div className="mt-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6E5B56]">
                    <Clock
                      className="w-4 h-4 text-[#B96C4B]"
                      aria-hidden="true"
                    />
                    <span>Horários de funcionamento</span>
                  </div>
                  <dl className="divide-y divide-[#5C403C]/10 border-y border-[#5C403C]/10">
                    {OPENING_HOURS.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <dt className="font-medium text-[#292A26]">
                          {item.label}
                        </dt>
                        <dd
                          className={`tabular-nums text-right ${
                            item.confirmed
                              ? "font-medium text-[#5C403C]"
                              : "text-[#6E5B56]"
                          }`}
                        >
                          {item.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Address & Modalities */}
                <div className="mt-7 space-y-4 text-sm text-[#292A26]/85">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#B96C4B] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#5C403C]">Endereço</p>
                      <p className="mt-0.5 leading-relaxed">
                        {RESTAURANT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#B96C4B] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#5C403C]">
                        Telefone / WhatsApp
                      </p>
                      <a
                        href={`tel:+${RESTAURANT_INFO.whatsappNumber}`}
                        className="mt-0.5 inline-block tabular-nums hover:text-[#B96C4B] transition-colors"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="pt-2 text-xs leading-relaxed text-[#6E5B56]">
                    Buffet livre e por quilo · Refeição no local e entrega
                    (consulte disponibilidade pelo WhatsApp).
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F1E7] bg-[#5C403C] hover:bg-[#4A3330] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B96C4B]"
                >
                  <span>Como Chegar</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl("geral")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C403C]"
                >
                  <span>Fale Conosco</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Google Maps Embed */}
            <div className="lg:col-span-7 min-h-[340px] lg:min-h-[500px] rounded-xl overflow-hidden border border-[#5C403C]/15 bg-[#F6F1E7] flex flex-col">
              <iframe
                title="Localização do Bendito Prato no Google Maps"
                src={RESTAURANT_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[340px] border-0"
              />
              <div className="px-5 py-3.5 bg-[#F6F1E7] border-t border-[#5C403C]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#292A26]/80">
                <span>Vila Eunice Nova · Cachoeirinha, RS</span>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#5C403C] hover:text-[#B96C4B] transition-colors inline-flex items-center gap-1"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
