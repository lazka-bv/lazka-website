/**
 * Content for the Bruce Mau-inspired concept. Every promise here is one Lazka
 * already makes (see lib/content.ts); nothing is added.
 */

export type Scale = {
  size: "S" | "M" | "L" | "XL";
  name: string;
  examples: string[];
  teams: string[];
  word?: string;
};

export const scales: Scale[] = [
  {
    size: "S",
    name: "Iets erbij",
    examples: ["Een groep erbij", "Een laadpaal op de oprit", "Een nieuwe groepenkast"],
    teams: ["Elektrotechniek"],
    word: "groepenkast",
  },
  {
    size: "M",
    name: "Eén ruimte",
    examples: ["Een badkamer", "Een keuken", "Een zolder"],
    teams: ["Renovatie", "Elektrotechniek"],
    word: "strippen",
  },
  {
    size: "L",
    name: "Het hele huis",
    examples: ["Een aanbouw of opbouw", "Een draagmuur eruit", "Een complete woningrenovatie"],
    teams: ["Bouw", "Renovatie", "Elektrotechniek"],
    word: "draagmuur",
  },
  {
    size: "XL",
    name: "Een heel pand",
    examples: ["Nieuwbouw", "Een pand dat iets anders wordt, zoals een slagerij die een bedrijfsruimte met twee appartementen wordt"],
    teams: ["Bouw", "Renovatie", "Elektrotechniek"],
    word: "transformatie",
  },
];

/** The worst things people expect from a verbouwing, and what Lazka does instead. */
export const worst = [
  { fear: "Niemand neemt op.", answer: "U hoort binnen één werkdag van ons." },
  { fear: "De offerte laat weken op zich wachten.", answer: "U heeft hem binnen 5 werkdagen na de opname.", word: "opname" },
  { fear: "Halverwege komen er kosten bij.", answer: "Meerwerk alleen na uw akkoord, op een vooraf afgesproken prijs.", word: "meerwerk" },
  { fear: "Er valt iets tegen, en u hoort het als laatste.", answer: "Valt er iets tegen, dan hoort u het direct van ons." },
  { fear: "Drie bedrijven, drie planningen, niemand verantwoordelijk.", answer: "Bouw, renovatie en elektra in één team. U heeft één aanspreekpunt." },
  { fear: "Na de oplevering is iedereen weg.", answer: "Ook daarna blijven we bereikbaar.", word: "oplevering" },
];

/** Construction words, explained. General definitions; Lazka-specific lines only where Lazka already promises it. */
export const words: Record<string, { term: string; text: string }> = {
  aanbouw: { term: "Aanbouw", text: "Een nieuwe ruimte die tegen het huis wordt gebouwd, meestal op de begane grond." },
  casco: { term: "Casco", text: "Het kale pand: constructie, gevel en dak, nog zonder afwerking en installaties." },
  constructeur: { term: "Constructeur", text: "De specialist die berekent of een constructie sterk genoeg is, bijvoorbeeld als er een draagmuur uit gaat." },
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
