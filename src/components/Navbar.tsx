import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  buildWhatsAppUrl,
  NAV_LINKS,
  RESTAURANT_INFO,
} from "../utils/benditoData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const whatsappGeneralUrl = buildWhatsAppUrl("geral");

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#5C403C]/12"
          : "bg-[#F6F1E7]/90 backdrop-blur-sm border-b border-[#5C403C]/8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#inicio"
          className="font-display text-2xl font-semibold tracking-tight text-[#5C403C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B96C4B]"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#292A26]/80 hover:text-[#5C403C] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B96C4B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B96C4B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C403C]"
          >
            <span>Fale Conosco</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#5C403C] hover:bg-[#5C403C]/8 transition-colors focus-visible:outline-2 focus-visible:outline-[#B96C4B]"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menu mobile"
          className="md:hidden bg-[#F6F1E7] border-t border-[#5C403C]/12 px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between min-h-[44px] px-2 text-base font-medium text-[#292A26] hover:text-[#5C403C] border-b border-[#5C403C]/8"
            >
              <span>{link.label}</span>
            </a>
          ))}
          <div className="pt-3">
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-3 text-sm font-medium text-[#F6F1E7] bg-[#B96C4B] hover:bg-[#9F583A] rounded-lg transition-colors"
            >
              <span>Fale Conosco pelo WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
