export const site = {
  name: "Lazka B.V.",
  url: "https://lazka.nl",
  description:
    "Bouw, renovatie en elektrotechniek onder één dak. Lazka uit Drunen bouwt, verbouwt en transformeert woningen en bedrijfspanden in Drunen, Waalwijk, 's-Hertogenbosch en omgeving.",
  email: "info@lazka.nl",
  phone: "+31 416 234 253",
  phoneHref: "tel:+31416234253",
  street: "De Bosschen 12",
  postalCode: "5151 RT",
  city: "Drunen",
  hours: [
    ["Maandag t/m vrijdag", "07:30 – 17:00"],
    ["Zaterdag", "Op afspraak"],
    ["Zondag", "Gesloten"],
  ] as const,
  towns: ["Drunen", "'s-Hertogenbosch", "Heusden", "Waalwijk", "Vught", "Tilburg", "Oss", "Boxtel"],
};
