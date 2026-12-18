/**
 * All copy that more than one page uses lives here, so a fact is written once.
 * Only facts Lazka can back up: no invented numbers, reviews or projects.
 * Sections that read an empty list (reviews, team) render nothing until it is filled.
 */

export type Service = {
  slug: "bouw" | "renovatie" | "elektrotechniek";
  title: string;
  summary: string;
  intro: string;
  items: { title: string; text: string }[];
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "bouw",
    title: "Bouw",
    summary: "Van fundering en constructie tot timmerwerk en afbouw.",
    intro:
      "Nieuwbouw, een aanbouw of een extra verdieping: we bouwen van fundering tot afwerking. De elektra zit in hetzelfde team, dus die gaat vanaf het begin mee in de planning.",
    items: [
      { title: "Nieuwbouw van woningen en bedrijfspanden", text: "Van fundering en constructie tot een pand dat klaar is voor gebruik." },
      { title: "Aanbouw, uitbouw en opbouw", text: "Meer ruimte aan uw huis, op de begane grond of op de verdieping." },
      { title: "Constructief werk en draagmuren", text: "Een muur eruit of een grotere opening, met de juiste constructie erachter." },
      { title: "Timmerwerk en maatwerk", text: "Binnen- en buitentimmerwerk, gemaakt voor uw pand." },
    ],
    metaDescription:
      "Nieuwbouw, aanbouw, opbouw en constructief werk door Lazka uit Drunen. Eén team voor bouw en elektra, gratis opname en een offerte binnen 5 werkdagen.",
  },
  {
    slug: "renovatie",
    title: "Renovatie",
    summary: "Een bestaand pand een nieuwe toekomst geven.",
    intro:
      "Van één ruimte tot een complete woning, of een bedrijfspand dat een nieuwe bestemming krijgt. We strippen, bouwen op en werken af, met de elektra in hetzelfde team.",
    items: [
      { title: "Sloop- en stripwerk", text: "Terug naar de kern van het pand, zodat we schoon kunnen beginnen." },
      { title: "Complete woningrenovatie", text: "Indeling, afwerking en installaties in één traject." },
      {
        title: "Transformatie van bedrijfspanden",
        text: "Een winkel of werkplaats ombouwen tot woonruimte of een nieuwe bedrijfsruimte, zoals aan de Grotestraat 133 in Drunen.",
      },
      { title: "Keukens, badkamers en zolders", text: "De ruimtes waar u dagelijks het meest van merkt, compleet vernieuwd." },
    ],
    metaDescription:
      "Woningrenovatie, transformatie van bedrijfspanden en keukens, badkamers en zolders door Lazka uit Drunen. Gratis opname, meerwerk alleen na uw akkoord.",
  },
  {
    slug: "elektrotechniek",
    title: "Elektrotechniek",
    summary: "Een goede installatie is de basis van elk gebouw.",
    intro:
      "Van een extra groep tot een complete installatie voor een woning of bedrijfspand. Verbouwt u met ons, dan nemen we de elektra meteen mee.",
    items: [
      {
        title: "Groepenkasten vervangen en uitbreiden",
        text: "Een nieuwe of grotere groepenkast, bijvoorbeeld voor een inductiekookplaat of een warmtepomp.",
      },
      { title: "Complete elektrische installaties", text: "Voor nieuwbouw, renovatie en bedrijfspanden." },
      { title: "Laadpalen voor thuis en bedrijf", text: "Een laadpaal op de oprit of bij uw bedrijf, aangesloten op uw groepenkast." },
      { title: "Zonnepanelen en thuisbatterijen", text: "Panelen op het dak, en een batterij om meer van uw eigen stroom te gebruiken." },
    ],
    metaDescription:
      "Groepenkasten, complete installaties, laadpalen, zonnepanelen en thuisbatterijen door Lazka uit Drunen. Ook als onderdeel van uw verbouwing.",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** What Lazka commits to. Shown in the hero, on werkwijze and on contact. */
export const promises = [
  { label: "Reactie op uw aanvraag", value: "Binnen één werkdag" },
  { label: "Opname op locatie", value: "Gratis en vrijblijvend" },
  { label: "Offerte", value: "Binnen 5 werkdagen" },
  { label: "Meerwerk", value: "Alleen na uw akkoord" },
];

/** From request to offerte: everything on this line is free. */
export const intakePoints = [
  { title: "Uw aanvraag", note: "Via het formulier, telefoon of e-mail" },
  { title: "Wij reageren", note: "En plannen de opname met u in" },
  { title: "Opname op locatie", note: "We bekijken de situatie en uw wensen" },
  { title: "Uw offerte", note: "Met planning en vaste afspraken" },
];
export const intakeSpans = ["binnen 1 werkdag", "wanneer het u past", "binnen 5 werkdagen"];

export const steps = [
  {
    title: "Opname",
    promise: "Gratis en vrijblijvend",
    text: "We bekijken de situatie op locatie en bespreken uw wensen en de mogelijkheden.",
    get: "Een afspraak op locatie en een eerlijk beeld van wat er kan.",
  },
  {
    title: "Plan",
    promise: "Binnen 5 werkdagen",
    text: "Werkzaamheden, planning en uitvoering werken we uit in een heldere offerte met vaste afspraken.",
    get: "Een offerte met planning en vaste afspraken, op papier.",
  },
  {
    title: "Realisatie",
    promise: "Eigen vakmensen",
    text: "Onze eigen mensen voeren het werk vakkundig en netjes uit. U houdt één vast aanspreekpunt.",
    get: "Eén vast aanspreekpunt, en meerwerk alleen na uw akkoord.",
  },
  {
    title: "Oplevering",
    promise: "Gereed voor gebruik",
    text: "Alles wordt gecontroleerd en opgeleverd, gereed voor gebruik. Ook daarna blijven we bereikbaar.",
    get: "Een gecontroleerde oplevering, en ook daarna blijven we bereikbaar.",
  },
];

export const faqs: { q: string; a: string; topics?: Service["slug"][] }[] = [
  { q: "Is een offerte vrijblijvend?", a: "Ja. De opname op locatie en de offerte zijn altijd gratis en zonder verplichtingen." },
  {
    q: "Ik weet nog niet precies wat ik wil. Kan ik toch een opname aanvragen?",
    a: "Ja. Tijdens de opname bekijken we samen wat er kan en wat verstandig is. Daarna maken we de offerte.",
  },
  {
    q: "Verzorgen jullie ook de elektra bij een verbouwing?",
    a: "Ja. Bouw, renovatie en elektrotechniek zitten bij ons in één team. Dat geeft korte lijnen en één aanspreekpunt.",
    topics: ["bouw", "renovatie", "elektrotechniek"],
  },
  {
    q: "Hoe gaan jullie om met meerwerk?",
    a: "Meerwerk voeren we alleen uit na uw akkoord, op een vooraf afgesproken prijs. Zo komt u niet voor verrassingen te staan.",
    topics: ["bouw", "renovatie"],
  },
  {
    q: "Werken jullie ook voor bedrijven?",
    a: "Ja. We werken voor particulieren en bedrijven, aan woningen en bedrijfspanden. Ook het ombouwen van een bedrijfspand naar woonruimte doen we.",
    topics: ["renovatie", "elektrotechniek"],
  },
  {
    q: "In welke regio werken jullie?",
    a: "Vanuit ons kantoor in Drunen werken we in de regio 's-Hertogenbosch, Waalwijk, Tilburg en omgeving. Ligt uw project verder weg? Neem gerust contact op, dan kijken we wat er kan.",
  },
];

export type Project = {
  slug: string;
  title: string;
  place: string;
  kind: string;
  summary: string;
  body: string[];
  status: string;
  role: string;
  image: { src: string; width: number; height: number; alt: string; note?: string };
};

export const projects: Project[] = [
  {
    slug: "grotestraat-133-drunen",
    title: "Grotestraat 133",
    place: "Drunen",
    kind: "Transformatie",
    summary: "Van voormalige slagerij naar een moderne bedrijfsruimte met twee appartementen.",
    body: [
      "Aan de Grotestraat in Drunen krijgt een voormalige slagerij een nieuwe bestemming: een moderne bedrijfsruimte en twee appartementen.",
      "Lazka ontwikkelt dit project zelf en voert het ook zelf uit. Zo laten we zien wat we doen: bestaande bouw nieuw leven inblazen.",
      "Tijdens de bouw vullen we deze pagina aan met foto's van het werk.",
    ],
    status: "Realisatie 2026 – 2027",
    role: "Ontwikkeling en uitvoering",
    image: {
      src: "/images/grotestraat-133-impressie.webp",
      width: 1920,
      height: 1546,
      alt: "Impressie van Grotestraat 133 in Drunen: een bakstenen pand met een glazen pui op de begane grond en appartementen erboven",
      note: "Impressie",
    },
  },
];

/** Google reviews, word for word. Never edit a review's text, and always link to all reviews. */
export const reviews: { name: string; text: string; date: string }[] = [];
export const reviewSource: { url: string; rating: number; count: number } | null = null;

/** People customers meet. First name and role only. */
export const team: { name: string; role: string; photo?: string }[] = [];
