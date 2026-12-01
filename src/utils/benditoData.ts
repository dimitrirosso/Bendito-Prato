export type WhatsAppIntent = "geral" | "buffet" | "entrega" | "evento";

export type EventCategoryId = "formaturas" | "casamentos" | "quinze_anos";

export type ServiceModeId = "local" | "entrega";

export interface RestaurantReview {
  id: string;
  quote: string;
  source: string;
}

export interface MenuHighlight {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface EventCategory {
  id: EventCategoryId;
  title: string;
  subtitle: string;
  description: string;
}

export interface ServiceMode {
  id: ServiceModeId;
  title: string;
  summary: string;
  detail: string;
  ctaLabel: string;
  intent: WhatsAppIntent;
}

export const RESTAURANT_INFO = {
  name: "Bendito Prato",
  segment: "Restaurante brasileiro",
  address:
    "Av. Cel. João Batista São da Silveira e Souza, 108 - Vila Eunice Nova, Cachoeirinha - RS, 94920-100",
  shortAddress:
    "Av. Cel. João Batista São da Silveira e Souza, 108 · Vila Eunice Nova, Cachoeirinha - RS",
  cep: "94920-100",
  phoneDisplay: "(51) 98928-5232",
  whatsappNumber: "5551989285232",
  googleRating: "4,7",
  googleRatingNumeric: 4.7,
  reviewCount: 177,
  priceRange: "R$ 20 a R$ 40 por pessoa",
  instagramHandle: "@bendito.prato",
  instagramUrl: "https://www.instagram.com/bendito.prato/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Bendito+Prato+Cachoeirinha+RS",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Av.%20Cel.%20Jo%C3%A3o%20Batista%20S%C3%A3o%20da%20Silveira%20e%20Souza,%20108,%20Cachoeirinha%20-%20RS,%2094920-100&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export const OPENING_HOURS = [
  {
    id: "weekdays",
    label: "Segunda a sexta-feira",
    hours: "11h15 às 14h15",
    confirmed: true,
  },
  {
    id: "saturday",
    label: "Sábado",
    hours: "11h30 às 14h30",
    confirmed: true,
  },
  {
    id: "sunday",
    label: "Domingo",
    hours: "Horário não informado",
    confirmed: false,
  },
] as const;

export const NAV_LINKS = [
  { href: "#buffet", label: "Buffet" },
  { href: "#destaques", label: "Destaques" },
  { href: "#dias-de-sabor", label: "Dias de Sabor" },
  { href: "#eventos", label: "Eventos" },
  { href: "#horarios", label: "Horários" },
] as const;

export const IMAGES = {
  hero: "/src/assets/images/imagem-buffet-principal_71d30dac.jpeg",
  buffetSaladas: "/src/assets/images/image_6763e618.png",
  vazioGrelhado: "/src/assets/images/image_03aea248.png",
  keyLimePie: "/src/assets/images/doces_8b1da07a.jpeg",
  interior: "/src/assets/images/Restaurante_b96276dd.png",
  eventos: "/src/assets/images/aniversario-bendito_b1b8f5cb.jpeg",
  realCarnesBuffet: "/src/assets/images/image_03aea248.png",
  realIlhaSaladas: "/src/assets/images/image_6763e618.png",
  realIlhaDoces: "/src/assets/images/doces_8b1da07a.jpeg",
  realMiniHamburguer: "/src/assets/images/Mini_hamb_rgueres_9034df9d.png",
  realPizza: "/src/assets/images/pizza_f7191f0f.jpeg",
  realBuffetSushi: "/src/assets/images/Buffet_sushi_bf3cefd3.png",
  realEventoLocal: "/src/assets/images/aniversario-bendito_b1b8f5cb.jpeg",
} as const;

export const GASTRONOMY_PILLARS = [
  {
    number: "01",
    title: "Buffet diversificado",
    description:
      "Seleção pensada para compor refeições equilibradas e saborosas todos os dias.",
  },
  {
    number: "02",
    title: "Comida brasileira",
    description:
      "Receitas tradicionais com preparo cuidadoso e tempero acolhedor.",
  },
  {
    number: "03",
    title: "Carnes",
    description:
      "Cortes selecionados e preparados na medida certa para acompanhar o almoço.",
  },
  {
    number: "04",
    title: "Saladas",
    description:
      "Opções frescas e variadas que trazem leveza e equilíbrio ao prato.",
  },
  {
    number: "05",
    title: "Acompanhamentos",
    description:
      "Variedade de guarnições clássicas para combinar com a sua escolha do dia.",
  },
  {
    number: "06",
    title: "Sobremesas",
    description:
      "O toque final perfeito para encerrar a refeição com suavidade.",
  },
] as const;

export const SERVICE_MODES: ServiceMode[] = [
  {
    id: "local",
    title: "Refeição no local",
    summary: "Almoço tranquilo em salão acolhedor e climatizado",
    detail:
      "Escolha entre buffet livre ou buffet por quilo diretamente no restaurante, em um ambiente preparado para receber você com conforto.",
    ctaLabel: "Tirar dúvidas pelo WhatsApp",
    intent: "buffet",
  },
  {
    id: "entrega",
    title: "Entrega",
    summary: "Sabor do Bendito Prato onde você estiver",
    detail:
      "Consulte diretamente com nossa equipe pelo WhatsApp a disponibilidade operacional, áreas atendidas e opções do dia para entrega.",
    ctaLabel: "Consultar entrega",
    intent: "entrega",
  },
];

export const MENU_HIGHLIGHTS: MenuHighlight[] = [
  {
    id: "grelhados",
    title: "Grelhados",
    category: "Carnes",
    description:
      "Seleção de carnes preparadas na grelha para servir suculentas e saborosas, em perfeita harmonia com os acompanhamentos do dia.",
    image: IMAGES.realCarnesBuffet,
    imageAlt: "Buffet de carnes e grelhados preparado no Bendito Prato",
  },
  {
    id: "ilha-de-saladas",
    title: "Ilha de saladas",
    category: "Frescor do buffet",
    description:
      "Bancada variada de saladas selecionadas para oferecer cor, textura e frescor em cada montagem do seu prato.",
    image: IMAGES.realIlhaSaladas,
    imageAlt: "Ilha de saladas frescas e variadas preparada no Bendito Prato",
  },
  {
    id: "ilha-de-doces",
    title: "Ilha de doces",
    category: "Sobremesas",
    description:
      "Variedade de sobremesas preparadas com cuidado para encerrar a sua refeição com leveza e sabor.",
    image: IMAGES.realIlhaDoces,
    imageAlt: "Ilha de doces e sobremesas variadas do Bendito Prato",
  },
];

export const WEEKLY_SPECIALS: MenuHighlight[] = [
  {
    id: "terca-hamburguer",
    title: "Terça - Hambúrguer",
    category: "Especial de terça-feira",
    description:
      "Mini hambúrgueres servidos fresquinhos no buffet para tornar o almoço de terça ainda mais saboroso.",
    image: IMAGES.realMiniHamburguer,
    imageAlt:
      "Mini hambúrgueres artesanais servidos no buffet do Bendito Prato às terças-feiras",
  },
  {
    id: "quinta-pizza",
    title: "Quinta - Pizza",
    category: "Especial de quinta-feira",
    description:
      "Fatias de pizza quentinhas que completam o buffet de quinta com massa macia e queijo derretido.",
    image: IMAGES.realPizza,
    imageAlt:
      "Fatias de pizza quentes com queijo derretido no buffet de quinta-feira do Bendito Prato",
  },
  {
    id: "sabado-sushi",
    title: "Sábado - Sushi",
    category: "Especial de sábado",
    description:
      "Variedade de peças de sushi preparadas com frescor para deixar o almoço de sábado ainda mais especial.",
    image: IMAGES.realBuffetSushi,
    imageAlt:
      "Variedade de peças de sushi dispostas no buffet de sábado do Bendito Prato",
  },
];

export const EXPERIENCE_FEATURES = [
  "Ambiente acolhedor",
  "Espaço climatizado",
  "Gastronomia brasileira",
  "Variedade no buffet",
  "Refeições no local",
  "Atendimento para diferentes ocasiões",
] as const;

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: "formaturas",
    title: "Formaturas",
    subtitle: "Celebração de conquistas",
    description:
      "Gastronomia cuidada nos detalhes para celebrar uma nova etapa ao lado de familiares e amigos.",
  },
  {
    id: "casamentos",
    title: "Casamentos",
    subtitle: "Recepções memoráveis",
    description:
      "Acolhimento, sabor e apresentação elegante para tornar a recepção do grande dia ainda mais especial.",
  },
  {
    id: "quinze_anos",
    title: "Festas de 15 anos",
    subtitle: "Noites inesquecíveis",
    description:
      "Cardápio versátil e atendimento atencioso para encantar convidados de todas as idades.",
  },
];

export const GOOGLE_REVIEWS: RestaurantReview[] = [
  {
    id: "rev-1",
    quote: "Ótima comida, atendimento, ambiente. Recomendo sempre.",
    source: "Avaliação verificada no Google",
  },
  {
    id: "rev-2",
    quote: "Muito bom: comida, atendimento e preço. Super indico!",
    source: "Avaliação verificada no Google",
  },
  {
    id: "rev-3",
    quote: "Comida boa estacionamento grátis e aceita meu vale. Adoramos.",
    source: "Avaliação verificada no Google",
  },
];

const WHATSAPP_MESSAGES: Record<WhatsAppIntent, string> = {
  geral:
    "Olá! Conheci o Bendito Prato pelo site e gostaria de mais informações.",
  buffet:
    "Olá! Conheci o Bendito Prato pelo site e gostaria de mais informações sobre o buffet.",
  entrega:
    "Olá! Conheci o Bendito Prato pelo site e gostaria de consultar informações sobre entrega.",
  evento:
    "Olá! Conheci o Bendito Prato pelo site e gostaria de saber mais sobre os serviços para eventos.",
};

export function buildWhatsAppUrl(
  intent: WhatsAppIntent,
  eventTypeLabel?: string,
): string {
  let message = WHATSAPP_MESSAGES[intent];
  if (intent === "evento" && eventTypeLabel) {
    message = `Olá! Conheci o Bendito Prato pelo site e gostaria de saber mais sobre os serviços para eventos (${eventTypeLabel}).`;
  }
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface OperatingStatus {
  state: "open" | "closed" | "unconfirmed";
  label: string;
  detail: string;
}

/**
 * Evaluates current operating status using dayOfWeek (0 = Sun ... 6 = Sat) and minutesSinceMidnight.
 * Sunday is never assumed open or closed per establishment brief.
 */
export function evaluateOperatingStatus(
  dayOfWeek: number,
  minutesSinceMidnight: number,
): OperatingStatus {
  if (dayOfWeek === 0) {
    return {
      state: "unconfirmed",
      label: "Domingo: horário não informado",
      detail: "Consulte pelo WhatsApp antes de visitar aos domingos.",
    };
  }

  if (dayOfWeek >= 1 && dayOfWeek <= 5) {
    const openMin = 11 * 60 + 15; // 11:15
    const closeMin = 14 * 60 + 15; // 14:15
    if (minutesSinceMidnight >= openMin && minutesSinceMidnight <= closeMin) {
      return {
        state: "open",
        label: "Aberto agora para o almoço",
        detail: "Hoje atendemos das 11h15 às 14h15.",
      };
    }
    return {
      state: "closed",
      label: "Atendimento de segunda a sexta",
      detail: "Horário de hoje: 11h15 às 14h15.",
    };
  }

  // Saturday (dayOfWeek === 6)
  const satOpen = 11 * 60 + 30; // 11:30
  const satClose = 14 * 60 + 30; // 14:30
  if (minutesSinceMidnight >= satOpen && minutesSinceMidnight <= satClose) {
    return {
      state: "open",
      label: "Aberto agora para o almoço de sábado",
      detail: "Hoje atendemos das 11h30 às 14h30.",
    };
  }
  return {
    state: "closed",
    label: "Atendimento aos sábados",
    detail: "Horário de sábado: 11h30 às 14h30.",
  };
}

export function getSaoPauloOperatingStatus(
  now: Date = new Date(),
): OperatingStatus {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const dayOfWeek = weekdayMap[weekdayStr] ?? 1;
  return evaluateOperatingStatus(dayOfWeek, hour * 60 + minute);
}
