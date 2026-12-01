import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppUrl,
  evaluateOperatingStatus,
  GOOGLE_REVIEWS,
  OPENING_HOURS,
  RESTAURANT_INFO,
} from "./benditoData";

test("RESTAURANT_INFO preserves exact verified business facts", () => {
  assert.equal(RESTAURANT_INFO.name, "Bendito Prato");
  assert.equal(RESTAURANT_INFO.googleRating, "4,7");
  assert.equal(RESTAURANT_INFO.reviewCount, 177);
  assert.equal(RESTAURANT_INFO.whatsappNumber, "5551989285232");
  assert.equal(
    RESTAURANT_INFO.instagramUrl,
    "https://www.instagram.com/bendito.prato/",
  );
  assert.equal(
    RESTAURANT_INFO.mapsUrl,
    "https://www.google.com/maps/search/?api=1&query=Bendito+Prato+Cachoeirinha+RS",
  );
  assert.equal(GOOGLE_REVIEWS.length, 3);
  assert.equal(OPENING_HOURS.find((h) => h.id === "sunday")?.confirmed, false);
});

test("SERVICE_MODES only includes Refeição no local and Entrega", async () => {
  const { SERVICE_MODES, MENU_HIGHLIGHTS, WEEKLY_SPECIALS } =
    await import("./benditoData");
  assert.deepEqual(
    SERVICE_MODES.map((m) => m.id),
    ["local", "entrega"],
  );
  assert.deepEqual(
    MENU_HIGHLIGHTS.map((h) => h.title),
    ["Grelhados", "Ilha de saladas", "Ilha de doces"],
  );
  assert.equal(MENU_HIGHLIGHTS[0].image, "/assets/aistudio/image_03aea248.png");
  assert.equal(MENU_HIGHLIGHTS[1].image, "/assets/aistudio/image_6763e618.png");
  assert.equal(
    MENU_HIGHLIGHTS[2].image,
    "/assets/aistudio/doces_8b1da07a.jpeg",
  );
  assert.deepEqual(
    WEEKLY_SPECIALS.map((w) => w.title),
    ["Terça - Hambúrguer", "Quinta - Pizza", "Sábado - Sushi"],
  );
  assert.equal(
    WEEKLY_SPECIALS[0].image,
    "/assets/aistudio/Mini_hamb_rgueres_9034df9d.png",
  );
  assert.equal(
    WEEKLY_SPECIALS[1].image,
    "/assets/aistudio/pizza_f7191f0f.jpeg",
  );
  assert.equal(
    WEEKLY_SPECIALS[2].image,
    "/assets/aistudio/Buffet_sushi_bf3cefd3.png",
  );
});

test("buildWhatsAppUrl generates properly encoded links for each conversion intent", () => {
  const general = buildWhatsAppUrl("geral");
  assert.ok(general.startsWith("https://wa.me/5551989285232?text="));
  assert.ok(
    decodeURIComponent(general).includes(
      "Olá! Conheci o Bendito Prato pelo site e gostaria de mais informações.",
    ),
  );

  const evento = buildWhatsAppUrl("evento");
  assert.ok(
    decodeURIComponent(evento).includes(
      "Olá! Conheci o Bendito Prato pelo site e gostaria de saber mais sobre os serviços para eventos.",
    ),
  );

  const eventoCustom = buildWhatsAppUrl("evento", "Casamentos");
  assert.ok(decodeURIComponent(eventoCustom).includes("(Casamentos)"));
});

test("evaluateOperatingStatus handles weekday, saturday, and unconfirmed sunday accurately", () => {
  // Wednesday at 12:00 (open)
  assert.equal(evaluateOperatingStatus(3, 12 * 60).state, "open");
  // Wednesday at 11:14 (before opening)
  assert.equal(evaluateOperatingStatus(3, 11 * 60 + 14).state, "closed");
  // Wednesday at 14:16 (after closing)
  assert.equal(evaluateOperatingStatus(3, 14 * 60 + 16).state, "closed");

  // Saturday at 11:30 (open) and 14:30 (open) and 14:31 (closed)
  assert.equal(evaluateOperatingStatus(6, 11 * 60 + 30).state, "open");
  assert.equal(evaluateOperatingStatus(6, 14 * 60 + 30).state, "open");
  assert.equal(evaluateOperatingStatus(6, 14 * 60 + 31).state, "closed");

  // Sunday must never report open or closed
  const sunday = evaluateOperatingStatus(0, 12 * 60);
  assert.equal(sunday.state, "unconfirmed");
  assert.equal(sunday.label, "Domingo: horário não informado");
});
