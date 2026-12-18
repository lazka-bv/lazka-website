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
  },
];

/** How a job runs, with the promise that goes with each step. Every promise is one Lazka already makes. */
export const steps = [
  {
    title: "Opname",
    promise: "Gratis en vrijblijvend",
    text: "U hoort binnen één werkdag van ons. We komen langs, bekijken de situatie en bespreken wat u wilt en wat er kan.",
  },
  {
    title: "Offerte",
    promise: "Binnen 5 werkdagen",
    text: "U krijgt een heldere offerte met planning en vaste afspraken, op papier.",
  },
  {
    title: "Uitvoering",
    promise: "Eén vast aanspreekpunt",
    text: "Onze eigen vakmensen doen het werk. Meerwerk alleen na uw akkoord, en valt er iets tegen, dan hoort u het direct.",
  },
  {
    title: "Oplevering",
    promise: "En daarna bereikbaar",
    text: "We controleren alles en leveren op, klaar voor gebruik. Onze service- en onderhoudsafdeling blijft bereikbaar.",
  },
];

/** Questions and answers, as on lazka.nl. */
export const faqs = [
  { q: "Is een offerte vrijblijvend?", a: "Ja. De opname op locatie en de offerte zijn altijd gratis en zonder verplichtingen." },
  {
    q: "Ik weet nog niet precies wat ik wil. Kan ik toch een opname aanvragen?",
    a: "Ja. Tijdens de opname bekijken we samen wat er kan en wat verstandig is. Daarna maken we de offerte.",
  },
  {
    q: "Verzorgen jullie ook de elektra bij een verbouwing?",
    a: "Ja. Bouw, renovatie, elektrotechniek en domotica zitten bij ons in één team. Dat geeft korte lijnen en één aanspreekpunt.",
  },
  {
    q: "Hoe gaan jullie om met meerwerk?",
    a: "Meerwerk voeren we alleen uit na uw akkoord, op een vooraf afgesproken prijs. Zo komt u niet voor verrassingen te staan.",
  },
  {
    q: "Werken jullie ook voor bedrijven?",
    a: "Ja. We werken voor particulieren en bedrijven, aan woningen en bedrijfspanden. Ook projectmatig onderhoud van woonwijken en het ombouwen van een bedrijfspand naar woonruimte doen we.",
  },
  {
    q: "In welke regio werken jullie?",
    a: "Vanuit ons kantoor in Drunen werken we in Drunen, Heusden, Waalwijk, 's-Hertogenbosch, Vught, Tilburg, Breda, Boxtel en Oss. Ligt uw project verder weg? Neem gerust contact op, dan kijken we wat er kan.",
  },
];

/**
 * Open positions (Kerim, 2026-12-18: allround loodgieter / installatiemonteur, stukadoor, tegelzetter and metselaar). Hours and
 * requirements stay out until a partner names them; add them as `hours` and
 * `asks`.
 */
export type Vacature = { id: string; title: string; text: string; hours?: string; asks?: string[] };
export const vacatures: Vacature[] = [
  {
    id: "installatiemonteur",
    title: "Allround loodgieter / installatiemonteur",
    text: "Je legt water- en afvoerleidingen aan, plaatst sanitair en sluit installaties aan, in nieuwbouw en bij renovaties van woningen en bedrijfspanden. Je werkt samen met onze bouwers en elektriciens, dus je weet vooraf wanneer jij aan de beurt bent.",
  },
  {
    id: "stukadoor",
    title: "Stukadoor",
    text: "Je zorgt voor strakke wanden en plafonds, in nieuwbouw en bij renovaties van woningen en bedrijfspanden. Jij maakt de laag af die de klant straks elke dag ziet.",
  },
  {
    id: "tegelzetter",
    title: "Tegelzetter",
    text: "Je tegelt badkamers, keukens, toiletten en vloeren, in nieuwbouw en bij renovaties. Netjes en waterdicht, want jouw werk ziet de klant elke dag.",
  },
  {
    id: "metselaar",
    title: "Metselaar",
    text: "Je metselt gevels, binnenmuren en aanbouwen, in nieuwbouw en bij renovaties van woningen en bedrijfspanden. Je werkt samen met onze timmerlieden en installateurs op één planning.",
  },
];
