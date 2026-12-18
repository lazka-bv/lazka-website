export const site = {
  name: "Lazka B.V.",
  url: "https://lazka.nl",
  description:
    "Bouw, renovatie en elektrotechniek in één team. Lazka uit Drunen bouwt, verbouwt en transformeert woningen en bedrijfspanden in Drunen, Waalwijk, 's-Hertogenbosch en omgeving.",
  email: "info@lazka.nl",
  phone: "+31 416 234 253",
  phoneDisplay: "0416 234 253",
  phoneHref: "tel:+31416234253",
  street: "De Bosschen 12",
  postalCode: "5151 RT",
  city: "Drunen",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lazka+B.V.+De+Bosschen+12+5151+RT+Drunen",
  hours: [
    ["Maandag t/m vrijdag", "07:30 – 17:00"],
    ["Zaterdag", "Op afspraak"],
    ["Zondag", "Gesloten"],
  ] as const,
  towns: ["Drunen", "'s-Hertogenbosch", "Heusden", "Waalwijk", "Vught", "Tilburg", "Oss", "Boxtel", "Breda"],
  /** Shown in the footer and on the over-ons page (KvK and BTW from Kerim, 2026-12-18). */
  kvk: "42083301",
  btw: "NL869630623B01",
};
