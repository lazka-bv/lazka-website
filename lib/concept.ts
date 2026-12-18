/**
 * Content for the Bruce Mau-inspired concept. Every promise here is one Lazka
 * already makes (see lib/content.ts); nothing is added.
 */

export type Service = {
  id: string;
  name: string;
  lead: string;
  body: string[];
  points: string[];
  pointsLabel: string;
  word?: string;
};

/** Lazka's four services, from Kerim's own descriptions (2026-12-18). */
export const services: Service[] = [
  {
    id: "nieuwbouw",
    name: "Nieuwbouw",
    lead: "Van eerste schets tot sleutel, met één vast aanspreekpunt.",
    body: [
      "We hebben alle kennis in huis om de bouw van uw pand te managen. Uw wensen vertalen we direct in het ontwerp, en u spreekt van begin tot eind dezelfde persoon.",
      "Ons team heeft samen meer dan tien jaar ervaring. We weten waar de zwakke plekken in een bouwproject zitten, en voorkomen zo veel onnodige problemen.",
    ],
    pointsLabel: "Wat u krijgt",
    points: ["Eén vast aanspreekpunt", "Uw wensen direct in het ontwerp", "Domotica en elektra vanaf de eerste tekening"],
    word: "casco",
  },
  {
    id: "renovatie",
    name: "Renovatie",
    lead: "Meer comfort in uw pand, snel en vakkundig.",
    body: [
      "We zijn veelzijdig en gespecialiseerd in renovatie, in en rond Drunen. We verbeteren het comfort van uw pand snel en vakkundig, en denken mee over de planning en de aanpak.",
      "Twijfelt u nog wat er kan? Ons advies is gratis en vrijblijvend.",
    ],
    pointsLabel: "Voor wie",
    points: ["Particuliere woningen", "Bedrijfspanden", "Projectmatig onderhoud van woonwijken"],
    word: "strippen",
  },
  {
    id: "domotica",
    name: "Domotica",
    lead: "Een slim huis, meteen goed aangelegd.",
    body: [
      "Comfort en gemak horen bij een goede renovatie. Gaan de muren toch open, dan is dat hét moment om uw huis slim te maken, bijvoorbeeld met verlichting of verwarming die u vanaf uw telefoon bedient.",
      "Wij leggen het aan, samen met de rest van de elektra.",
    ],
    pointsLabel: "En de rest van de elektra",
    points: ["Groepenkasten vervangen en uitbreiden", "Laadpalen voor thuis en bedrijf", "Zonnepanelen en thuisbatterijen"],
    word: "domotica",
  },
  {
    id: "service",
    name: "Service en onderhoud",
    lead: "Voor één pand of een hele wijk.",
    body: [
      "Voor het dagelijks onderhoud van uw pand of van meerdere woningen kunt u bij ons terecht.",
      "Gaat er na de bouw toch iets mis? Onze service- en onderhoudsafdeling is makkelijk bereikbaar en strijkt de plooien snel glad.",
    ],
    pointsLabel: "Wat u krijgt",
    points: ["Dagelijks onderhoud", "Eén pand of meerdere woningen", "Snel geholpen als er iets is"],
    word: "oplevering",
  },
];

/** The worst things people expect from a verbouwing, and what Lazka does instead. */
export const worst = [
  { fear: "Niemand neemt op.", answer: "U hoort binnen één werkdag van ons." },
  { fear: "De offerte laat weken op zich wachten.", answer: "U heeft hem binnen 5 werkdagen na de opname.", word: "opname" },
  { fear: "Halverwege komen er kosten bij.", answer: "Meerwerk alleen na uw akkoord, op een vooraf afgesproken prijs.", word: "meerwerk" },
  { fear: "Er valt iets tegen, en u hoort het als laatste.", answer: "Valt er iets tegen, dan hoort u het direct van ons." },
  { fear: "Drie bedrijven, drie planningen, niemand verantwoordelijk.", answer: "Bouw, renovatie en elektra in één team. U heeft één aanspreekpunt." },
  { fear: "Na de oplevering is iedereen weg.", answer: "Onze service- en onderhoudsafdeling blijft bereikbaar, ook na de oplevering." },
];

/** Construction words, explained. General definitions; Lazka-specific lines only where Lazka already promises it. */
export const words: Record<string, { term: string; text: string }> = {
  aanbouw: { term: "Aanbouw", text: "Een nieuwe ruimte die tegen het huis wordt gebouwd, meestal op de begane grond." },
  casco: { term: "Casco", text: "Het kale pand: constructie, gevel en dak, nog zonder afwerking en installaties." },
  constructeur: { term: "Constructeur", text: "De specialist die berekent of een constructie sterk genoeg is, bijvoorbeeld als er een draagmuur uit gaat." },
  domotica: {
    term: "Domotica",
    text: "Techniek die uw huis slim maakt, zoals verlichting of verwarming die vanzelf werkt of die u met een app bedient.",
  },
  draagmuur: {
    term: "Draagmuur",
    text: "Een muur die een deel van het gebouw draagt. Eruit halen kan, maar alleen met een constructieve oplossing, zoals een stalen balk, berekend door een constructeur.",
  },
  groepenkast: {
    term: "Groepenkast",
    text: "De kast waar de stroom uw huis binnenkomt en over groepen wordt verdeeld, elk met een eigen beveiliging.",
  },
  meerwerk: {
    term: "Meerwerk",
    text: "Werk dat er tijdens het project bij komt en niet in de offerte stond. Bij Lazka alleen na uw akkoord, op een vooraf afgesproken prijs.",
  },
  minderwerk: { term: "Minderwerk", text: "Werk uit de offerte dat toch niet wordt uitgevoerd en dus niet wordt gerekend." },
  omgevingsvergunning: {
    term: "Omgevingsvergunning",
    text: "De vergunning van de gemeente die voor sommige verbouwingen nodig is. Of dat voor uw plan geldt, ziet u in het Omgevingsloket.",
  },
  opbouw: { term: "Opbouw", text: "Een extra verdieping bovenop een bestaand deel van het huis, bijvoorbeeld op een aanbouw of garage." },
  opname: { term: "Opname", text: "Ons bezoek op locatie: we bekijken de situatie en bespreken uw wensen. Bij Lazka gratis en vrijblijvend." },
  oplevering: { term: "Oplevering", text: "Het moment waarop het werk klaar is, gecontroleerd en aan u overgedragen." },
  stelpost: {
    term: "Stelpost",
    text: "Een bedrag in de offerte voor iets dat nog niet vastligt, zoals tegels die u nog uitkiest. Achteraf wordt het verrekend met wat het echt kost.",
  },
  strippen: { term: "Strippen", text: "Een ruimte terugbrengen tot de kale constructie, door afwerking en oude installaties weg te halen." },
  thuisbatterij: { term: "Thuisbatterij", text: "Een batterij in huis die stroom opslaat, bijvoorbeeld van uw zonnepanelen, om die later zelf te gebruiken." },
  transformatie: { term: "Transformatie", text: "Een pand een nieuwe functie geven, bijvoorbeeld van winkel naar woonruimte." },
  uitbouw: { term: "Uitbouw", text: "Een vergroting van een bestaande ruimte, zoals de woonkamer die een paar meter de tuin in gaat." },
};

export const wordList = Object.entries(words)
  .map(([id, w]) => ({ id, ...w }))
  .sort((a, b) => a.term.localeCompare(b.term, "nl"));
