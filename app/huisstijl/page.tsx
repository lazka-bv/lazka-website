import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { Archivo } from "next/font/google";
import { Copy } from "./Copy";
import "./brand.css";

// lazka.nl/huisstijl: Lazka's brand kit. Hidden at the owner's request (2026-12-18): no page links to it,
// it is not in the sitemap and it carries noindex (here and in public/_headers), so only people with the
// link find it. Don't add a redirect from the old /brand either: that would show the way here.
// Everything it lists comes from public/brand/ (served under /brand/...), which the vault's brand kit tool
// writes (brain-lazka, Brand/tools/brandkit.py publish). Change the kit there, not in public/brand/.
// The page has its own styles, all under .bk, and shares nothing else. Its colours and type scale are
// brand.json's, set as CSS variables on .bk, so the page follows Brand Look by itself.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--bk-font", display: "swap" });

export const metadata: Metadata = {
  title: "Huisstijl",
  description:
    "Logo's, kleuren, lettertype, iconen en graphics van Lazka B.V. om te downloaden, met de regels voor drukkers, reclamemakers en AI-modellen.",
  alternates: { canonical: "/huisstijl" },
  robots: { index: false, follow: false },
};

type Kleur = { token: string; naam: string; hex: string; rgb: string; gebruik: string };
type Stap = { stap: string; token: string; min: number; max: number; css: string; gebruik: string };
type LogoFile = { naam: string; soort: string; kleur: string; svg: string; png: string[]; pdf: string | null };
type Icoon = { naam: string; groep: string; label: string; svg: string };
type Graphic = { naam: string; svg: string; png: string; pdf: string | null; breedte: number; hoogte: number };
type Foto = { project: string; soort: string; bijschrift: string; alt: string; bestanden: string[] };
type Kit = {
  bijgewerkt: string;
  kleuren: Kleur[];
  lettertype: {
    bestanden: string[];
    koppen: { gewicht: number; breedte: number };
    tekst: { gewicht: number };
    labels: { gewicht: number };
    schaal: { vloeiend: { van: number; tot: number }; stappen: Stap[] };
  };
  logos: LogoFile[];
  iconen: Icoon[];
  iconenSprite: string;
  iconenOverzicht: string;
  graphics: Graphic[];
  fotos: Foto[];
  zip: { pad: string; bytes: number };
};

const root = path.join(process.cwd(), "public", "brand");
const kit: Kit = JSON.parse(readFileSync(path.join(root, "brand.json"), "utf8"));
const href = (p: string) => `/brand/${p}`;
const file = (p: string) => p.split("/").pop() ?? p;
const iconSvg = (p: string) =>
  readFileSync(path.join(root, p), "utf8")
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
const mb = (bytes: number) => (bytes / 1_000_000).toLocaleString("nl-NL", { maximumFractionDigits: 1 });
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(kit.bijgewerkt));
const schaal = kit.lettertype.schaal;
const tokens = Object.fromEntries([
  ...kit.kleuren.map((k) => [`--bk-${k.token}`, k.hex]),
  ...schaal.stappen.map((s) => [`--bk-${s.token}`, s.css]),
]) as CSSProperties;
const zin = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const soorten = [
  { soort: "logo", titel: "Logo met tagline", tekst: "Het volledige logo, vanaf 260 pixels of 55 millimeter breed." },
  { soort: "woordmerk", titel: "Woordmerk", tekst: "Alleen het woord, voor kleine maten en smalle plekken. Vanaf 80 pixels of 18 millimeter breed." },
  {
    soort: "icoon",
    titel: "Icoon",
    tekst:
      "Het dak op een vierkant, de hele A uit het logo met de driehoek erin, of die A met een tweede dak als extra laag. Voor app-iconen en profielfoto's; past ook in een ronde uitsnede. Als favicon alleen het dak: de driehoek is pas vanaf 32 pixels te zien, de extra laag vanaf 64.",
  },
  { soort: "dak", titel: "Dak", tekst: "Het koperen dak uit het logo, los: voor stempels, opsommingen en hoeken." },
];
// The icons stand as a grid: one row per background, the roof, the triangle and the extra layer side by side.
const kleurVolgorde = ["grafiet", "grafiet-driehoek", "grafiet-lagen", "wit", "grafiet-mono", "wit-mono", "zwart", "koper", "koper-driehoek", "koper-lagen"];

const icoonNamen: Record<string, string> = {
  grafiet: "Grafiet met koper",
  koper: "Koper met grafiet",
  "grafiet-driehoek": "Grafiet met driehoek",
  "koper-driehoek": "Koper met driehoek",
  "grafiet-lagen": "Grafiet met extra laag",
  "koper-lagen": "Koper met extra laag",
};

function logoNaam(l: LogoFile) {
  if (l.soort === "icoon") return icoonNamen[l.kleur] ?? l.kleur;
  if (l.soort === "dak") return { grafiet: "Grafiet", wit: "Wit", zwart: "Zwart", koper: "Koper" }[l.kleur] ?? l.kleur;
  return (
    { grafiet: "Grafiet met koper", wit: "Wit met koper", "grafiet-mono": "Grafiet, één kleur", "wit-mono": "Wit, één kleur", zwart: "Zwart" }[
      l.kleur
    ] ?? l.kleur
  );
}

function logoGrond(l: LogoFile) {
  if (l.kleur.startsWith("wit")) return "donker";
  if (l.kleur === "grafiet-mono") return "koper";
  return l.soort === "icoon" || l.soort === "dak" ? "beton" : "licht";
}

function fontNaam(f: string) {
  const naam = file(f).replace(".ttf", "");
  if (naam.endsWith("-Variable")) return naam.includes("Italic") ? "Archivo cursief, variabel" : "Archivo variabel";
  return naam.replace("-", " ");
}

// Variable font first, then the fixed weights from light to heavy, italic last (rarely needed).
function fontPlek(f: string) {
  const naam = file(f);
  if (naam.includes("Italic")) return 9;
  return ["-Variable", "Regular", "SemiBold", "-Bold", "ExtraBold"].findIndex((k) => naam.includes(k));
}

const graphicVolgorde = ["huis-doorsnede", "werkwijze", "maatlijn", "muur", "raster", "regio", "dak-patroon", "voor-na", "bouwbord"];
const graphicPlek = (naam: string) => graphicVolgorde.findIndex((k) => naam.startsWith(k));

const groepen: Record<string, string> = { interface: "Interface", bouw: "Bouw", renovatie: "Renovatie en afbouw", elektra: "Elektrotechniek" };

function graphicTekst(naam: string) {
  const delen: [string, string][] = [
    ["huis-doorsnede", "Het huis in doorsnede: constructie, installatie en elektra, en afwerking"],
    ["maatlijn", "Van aanvraag tot offerte, op een maatlijn"],
    ["werkwijze", "De vier stappen: opname, plan, realisatie en oplevering"],
    ["muur-drie-lagen", "De muur in drie lagen: afwerking, installatie en constructie"],
    ["raster-96", "96% binnen planning, in 100 vakjes"],
    ["regio", "Vanuit Drunen naar de plaatsen waar we werken"],
    ["dak-patroon", "Patroon van het dak uit het logo"],
    ["bouwbord", "Bouwbord Grotestraat 133, verhouding 3:2, met QR-code"],
    ["voor-na-opmaak", "Opmaak van voor- en na-beelden"],
  ];
  const basis = delen.find(([k]) => naam.startsWith(k))?.[1] ?? naam;
  const variant = naam.endsWith("-licht")
    ? "voor lichte achtergronden"
    : naam.endsWith("-donker")
      ? "op grafiet"
      : naam.match(/-(grafiet|beton|koper)$/)?.[1] ?? naam.match(/-(1x1|16x9)$/)?.[1]?.replace("x", ":") ?? "";
  return { basis, variant };
}

// The type scale: headings in heading type, the label step as a label, the rest as text.
const soortStap = (s: Stap) => (/^t-(display|h\d)$/.test(s.token) ? "kop" : s.token === "t-label" ? "label" : "tekst");
const maat = (s: Stap) => (s.min === s.max ? `${s.min} px` : `${s.min}–${s.max} px`);
function gewicht(s: Stap) {
  const { koppen, labels, tekst } = kit.lettertype;
  if (soortStap(s) === "kop") return `Gewicht ${koppen.gewicht}, breedte ${koppen.breedte}`;
  if (soortStap(s) === "label") return `Gewicht ${labels.gewicht}, geen hoofdletters`;
  return `Gewicht ${tekst.gewicht}`;
}

// The main action on each background (Brand Look, Layout: action colours).
const gronden = [
  { grond: "licht", naam: "Op wit", knop: "grafiet", link: true, uitleg: "Knop in grafiet. Tekstlinks in koper donker, nooit in koper." },
  { grond: "beton", naam: "Op beton", knop: "grafiet", link: true, uitleg: "Knop in grafiet. Tekstlinks in koper donker." },
  { grond: "koper", naam: "Op koper", knop: "grafiet", link: false, uitleg: "Knop in grafiet, en alle tekst in grafiet." },
  { grond: "donker", naam: "Op grafiet", knop: "koper", link: false, uitleg: "Knop in koper, met grafiet tekst." },
];

function Tekening() {
  // The logo as a construction drawing: its clear space and smallest size, measured.
  const x0 = 15.59, x1 = 567.73, y0 = 21.31, yLetters = 103.86, y1 = 150.78;
  const c = (yLetters - y0) / 2;
  const yMaat = y1 + c + 34;
  const tick = (x: number, y: number) => `M${x - 6} ${y + 6}L${x + 6} ${y - 6}`;
  return (
    <svg className="bk-tekening" viewBox={`${x0 - c - 70} ${y0 - c - 46} ${x1 - x0 + 2 * c + 110} ${y1 - y0 + 2 * c + 130}`} role="img"
      aria-label="Het logo met de vrije ruimte eromheen: een halve letterhoogte, en de kleinste maat: 260 pixels of 55 millimeter breed">
      <image href="/brand/logos/svg/lazka-logo-wit.svg" x={14.59} y={20.313} width={554.141} height={131.467} />
      <rect className="bk-tekening__ruimte" x={x0 - c} y={y0 - c} width={x1 - x0 + 2 * c} height={y1 - y0 + 2 * c} />
      <text className="bk-tekening__label" x={x0 - c} y={y0 - c - 12}>
        Vrije ruimte rondom: een halve letterhoogte
      </text>
      <g className="bk-tekening__maat">
        <path pathLength={1} d={`M${x0 - c - 30} ${y0}V${yLetters}M${x0 - c - 40} ${y0}H${x0 - c - 20}M${x0 - c - 40} ${yLetters}H${x0 - c - 20}`} />
        <path pathLength={1} className="bk-tekening__tick" d={`${tick(x0 - c - 30, y0)}${tick(x0 - c - 30, yLetters)}`} />
        <path pathLength={1} d={`M${x0} ${y1 + 8}V${yMaat + 12}M${x1} ${y1 + 8}V${yMaat + 12}M${x0 - 14} ${yMaat}H${x1 + 14}`} />
        <path pathLength={1} className="bk-tekening__tick" d={`${tick(x0, yMaat)}${tick(x1, yMaat)}`} />
      </g>
      <text className="bk-tekening__label" x={x0 - c - 42} y={(y0 + yLetters) / 2} transform={`rotate(-90 ${x0 - c - 42} ${(y0 + yLetters) / 2})`} textAnchor="middle">
        letterhoogte
      </text>
      <text className="bk-tekening__label bk-tekening__label--maat" x={(x0 + x1) / 2} y={yMaat + 30} textAnchor="middle">
        Kleinste maat: 260 pixels of 55 millimeter breed
      </text>
    </svg>
  );
}

export default function BrandPage() {
  const logos = (soort: string) =>
    kit.logos.filter((l) => l.soort === soort).sort((a, b) => kleurVolgorde.indexOf(a.kleur) - kleurVolgorde.indexOf(b.kleur));
  const groepNamen = Object.keys(groepen).filter((g) => kit.iconen.some((i) => i.groep === g));
  const fonts = kit.lettertype.bestanden;

  return (
    <div className={`bk ${archivo.variable}`} style={tokens}>
      <section className="bk-held" aria-labelledby="bk-titel">
        <div className="bk-held__tekst">
          <h1 id="bk-titel">Huisstijl van Lazka</h1>
          <p>
            Logo&apos;s, kleuren, lettertype, iconen en graphics om te downloaden, met de regels erbij. Voor drukkers, reclamemakers, partners en
            AI-modellen die iets voor Lazka maken.
          </p>
          <div className="bk-held__acties">
            <a className="bk-knop bk-knop--koper" href={href(kit.zip.pad)} download>
              Download alles ({mb(kit.zip.bytes)} MB)
            </a>
            <a className="bk-knop bk-knop--lijn" href="#ai">
              Regels voor AI-modellen
            </a>
          </div>
        </div>
        <Tekening />
      </section>

      <nav className="bk-inhoud" aria-label="Op deze pagina">
        {[
          ["#logo", "Logo"],
          ["#kleuren", "Kleuren"],
          ["#lettertype", "Lettertype"],
          ["#iconen", "Iconen"],
          ["#graphics", "Graphics"],
          ["#fotos", "Foto's"],
          ["#sjablonen", "Sjablonen"],
          ["#ai", "Voor AI-modellen"],
        ].map(([to, label]) => (
          <a key={to} href={to}>
            {label}
          </a>
        ))}
      </nav>

      <section className="bk-sectie" id="logo" aria-labelledby="bk-logo">
        <div className="bk-sectie__kop">
          <h2 id="bk-logo">Logo</h2>
          <p>
            Gebruik altijd deze bestanden. Op licht grafiet met koper, op donker wit met koper, op koper het logo in één kleur. Rond het logo blijft een
            halve letterhoogte leeg.
          </p>
        </div>
        <div className="bk-sectie__body">
          {soorten.map((s) => (
            <div key={s.soort} className="bk-groep">
              <h3>{s.titel}</h3>
              <p className="bk-groep__tekst">{s.tekst}</p>
              <ul className={`bk-logos bk-logos--${s.soort}`}>
                {logos(s.soort).map((l) => (
                  <li key={l.naam} className="bk-logo">
                    <div className={`bk-logo__vlak bk-grond--${logoGrond(l)} bk-logo__vlak--${l.soort}`}>
                      <img src={href(l.svg)} alt={`Lazka ${s.titel.toLowerCase()}, ${logoNaam(l).toLowerCase()}`} loading="lazy" />
                    </div>
                    <p className="bk-logo__naam">{logoNaam(l)}</p>
                    <p className="bk-bestanden">
                      <a href={href(l.svg)} download>
                        SVG
                      </a>
                      {l.pdf && (
                        <a href={href(l.pdf)} download>
                          PDF
                        </a>
                      )}
                      {l.png.map((p) => (
                        <a key={p} href={href(p)} download>
                          PNG {p.match(/-(\d+)\.png$/)?.[1]}
                        </a>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="bk-niet">
            <h3>Niet doen</h3>
            <ul>
              <li>Het logo natekenen, of de tagline in een ander lettertype zetten.</li>
              <li>Het logo uitrekken, indrukken, draaien of effecten geven.</li>
              <li>Een logo met koperen dak op koper: het dak verdwijnt. Gebruik daar het logo in één kleur.</li>
              <li>Het oude gouden huisjeslogo of de slogan &ldquo;Van idee naar realisatie&rdquo;.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bk-sectie" id="kleuren" aria-labelledby="bk-kleuren">
        <div className="bk-sectie__kop">
          <h2 id="bk-kleuren">Kleuren</h2>
          <p>Grafiet en wit dragen bijna alles. Koper is het accent dat het Lazka maakt. Klik op een kleurcode om hem te kopiëren.</p>
        </div>
        <div className="bk-sectie__body">
          <ul className="bk-kleuren">
            {kit.kleuren.map((k) => (
              <li key={k.token} className="bk-kleur">
                <div className="bk-kleur__vlak" style={{ background: k.hex }} />
                <p className="bk-kleur__naam">{k.naam}</p>
                <Copy text={k.hex} label={`Kleurcode ${k.naam}`} />
                <p className="bk-kleur__rgb">RGB {k.rgb}</p>
                <p className="bk-kleur__gebruik">{k.gebruik}</p>
              </li>
            ))}
          </ul>
          <ul className="bk-punten">
            <li>Koper als tekst op wit alleen groot, vanaf 24 pixels. Voor koperkleurige tekst en links: koper donker.</li>
            <li>Grijs alleen voor lijnen in tekeningen op grafiet, nooit voor tekst.</li>
            <li>Voor drukwerk zijn nog geen CMYK- of Pantone-waarden vastgelegd: vraag de drukker om een proef.</li>
          </ul>
          <div className="bk-groep bk-groep--los">
            <h3>Knoppen en links</h3>
            <p className="bk-groep__tekst">
              Eén hoofdactie per scherm, genoemd naar wat er gebeurt. De knop in het menu heet gewoon Contact.
            </p>
            <ul className="bk-acties">
              {gronden.map((g) => (
                <li key={g.grond}>
                  <div className={`bk-acties__vlak bk-grond--${g.grond}`} aria-hidden="true">
                    <span className={`bk-knop bk-knop--${g.knop}`}>Vraag een gratis opname aan</span>
                    {g.link && <span className="bk-acties__link">Bel 0416 234 253</span>}
                  </div>
                  <p className="bk-acties__naam">{g.naam}</p>
                  <p className="bk-acties__uitleg">{g.uitleg}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bk-sectie" id="lettertype" aria-labelledby="bk-lettertype">
        <div className="bk-sectie__kop">
          <h2 id="bk-lettertype">Lettertype</h2>
          <p>Eén letter: Archivo. Gratis, ook voor drukwerk, onder de SIL Open Font License.</p>
        </div>
        <div className="bk-sectie__body">
          <p className="bk-bestanden">
            {fonts
              .filter((f) => f.endsWith(".ttf"))
              .sort((a, b) => fontPlek(a) - fontPlek(b))
              .map((f) => (
                <a key={f} href={href(f)} download>
                  {fontNaam(f)}
                </a>
              ))}
            {fonts
              .filter((f) => f.endsWith("OFL.txt"))
              .map((f) => (
                <a key={f} href={href(f)} download>
                  Licentie
                </a>
              ))}
          </p>
          <p className="bk-noot">De vaste gewichten zijn voor Word, PowerPoint en Canva. In Google Documenten staat Archivo bij Meer lettertypen.</p>
          <div className="bk-groep bk-groep--los">
            <h3>Schaal op het scherm</h3>
            <p className="bk-groep__tekst">
              Eén maat per rol. Display tot en met Lead groeien mee met het scherm, van {schaal.vloeiend.van} tot {schaal.vloeiend.tot} pixels breed:
              de voorbeelden staan op de maat van uw scherm.
            </p>
            <ul className="bk-schaal">
              {schaal.stappen.map((s) => (
                <li key={s.token}>
                  <div className="bk-schaal__over">
                    <p className="bk-schaal__stap">
                      {s.stap} <span>{maat(s)}</span>
                    </p>
                    <p>{zin(s.gebruik)}</p>
                    <p>{gewicht(s)}</p>
                  </div>
                  <p className={`bk-schaal__voorbeeld bk-schaal__voorbeeld--${soortStap(s)}`} style={{ fontSize: `var(--bk-${s.token})` }}>
                    {soortStap(s) === "label" ? "Vraag een gratis opname aan" : "Bouwen zonder omwegen."}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bk-sectie" id="iconen" aria-labelledby="bk-iconen">
        <div className="bk-sectie__kop">
          <h2 id="bk-iconen">Iconen</h2>
          <p>
            {kit.iconen.length} eigen lijniconen op een raster van 24 pixels, lijndikte 1,7. Klik op een icoon om het als SVG te downloaden.
          </p>
        </div>
        <div className="bk-sectie__body">
          <p className="bk-bestanden">
            <a href={href(kit.iconenSprite)} download>
              Alle iconen (SVG-sprite)
            </a>
            <a href={href(kit.iconenOverzicht)} download>
              Overzicht (PNG)
            </a>
          </p>
          <ul className="bk-punten">
            <li>In grafiet of wit: ze nemen de kleur van de tekst aan. Nooit gevuld, nooit gemengd met andere iconen.</li>
            <li>
              Naast tekst mogen ze koper of koper donker zijn, als markering bij een dienst of een contactweg, zoals onderaan deze pagina. Nooit als
              enige drager van de betekenis.
            </li>
          </ul>
          {groepNamen.map((g) => (
            <div key={g} className="bk-groep">
              <h3>{groepen[g]}</h3>
              <ul className="bk-iconen">
                {kit.iconen
                  .filter((i) => i.groep === g)
                  .map((i) => (
                    <li key={i.naam}>
                      <a href={href(i.svg)} download title={`${i.label} downloaden`}>
                        <span className="bk-icoon" dangerouslySetInnerHTML={{ __html: iconSvg(i.svg) }} />
                        <span className="bk-icoon__naam">{i.naam}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bk-sectie" id="graphics" aria-labelledby="bk-graphics">
        <div className="bk-sectie__kop">
          <h2 id="bk-graphics">Graphics</h2>
          <p>Getekend zoals een bouwtekening: elke graphic legt iets uit. Gebruik ze zoals ze zijn, met ruimte eromheen.</p>
        </div>
        <div className="bk-sectie__body">
          <ul className="bk-graphics">
            {[...kit.graphics].sort((a, b) => graphicPlek(a.naam) - graphicPlek(b.naam) || a.naam.localeCompare(b.naam)).map((g) => {
              const t = graphicTekst(g.naam);
              return (
                <li key={g.naam} className="bk-graphic">
                  <div className={`bk-graphic__vlak ${/-(licht|beton)$/.test(g.naam) ? "bk-grond--licht" : "bk-grond--beton"}`}>
                    <img src={href(g.png)} alt={t.basis} loading="lazy" width={g.breedte} height={g.hoogte} />
                  </div>
                  <p className="bk-graphic__naam">
                    {t.basis}
                    {t.variant && <span>, {t.variant}</span>}
                  </p>
                  <p className="bk-bestanden">
                    <a href={href(g.svg)} download>
                      SVG
                    </a>
                    <a href={href(g.png)} download>
                      PNG
                    </a>
                    {g.pdf && (
                      <a href={href(g.pdf)} download>
                        PDF
                      </a>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bk-sectie" id="fotos" aria-labelledby="bk-fotos">
        <div className="bk-sectie__kop">
          <h2 id="bk-fotos">Foto&apos;s</h2>
          <p>Alleen echt werk van Lazka, bij daglicht, recht van voren. Voor en na vanaf dezelfde plek.</p>
        </div>
        <div className="bk-sectie__body">
          {kit.fotos.length === 0 ? (
            <div className="bk-leeg">
              <p>
                Hier komen voor- en na-foto&apos;s van onze eigen projecten, zodra de klant akkoord is. Tot die tijd: gebruik geen stockfoto&apos;s
                alsof het werk van Lazka is. Een foto van ons werk nodig? Mail{" "}
                <a href="mailto:info@lazka.nl">info@lazka.nl</a>.
              </p>
            </div>
          ) : (
            <ul className="bk-fotos">
              {kit.fotos.map((f) => (
                <li key={f.bestanden[0]} className="bk-foto">
                  <img src={`/${f.bestanden.find((b) => b.endsWith(".jpg")) ?? f.bestanden[0]}`} alt={f.alt} loading="lazy" />
                  <p className="bk-graphic__naam">{f.bijschrift}</p>
                  <p className="bk-bestanden">
                    {f.bestanden.map((b) => (
                      <a key={b} href={`/${b}`} download>
                        {file(b).replace(/^.*?-(\d+-)?/, "").toUpperCase().replace(".JPG", " JPG").replace(".WEBP", " WebP")}
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="bk-sectie" id="sjablonen" aria-labelledby="bk-sjablonen">
        <div className="bk-sectie__kop">
          <h2 id="bk-sjablonen">Sjablonen</h2>
          <p>
            Briefpapier, projectvoorstel, presentatie en e-mailhandtekening houden we intern, zodat niemand een offerte of factuur van Lazka kan
            nabootsen. Werkt u voor ons en heeft u er een nodig? Mail <a href="mailto:info@lazka.nl">info@lazka.nl</a>.
          </p>
        </div>
      </section>

      <section className="bk-sectie bk-sectie--ai" id="ai" aria-labelledby="bk-ai">
        <div className="bk-sectie__kop">
          <h2 id="bk-ai">Voor AI-modellen</h2>
          <p>Laat u een AI-model iets voor Lazka maken? Geef het eerst deze regels. Dan schrijft en ontwerpt het zoals wij.</p>
        </div>
        <div className="bk-sectie__body">
          <div className="bk-prompt">
            <p className="bk-prompt__uitleg">Zet dit bovenaan uw vraag:</p>
            <Copy
              className="bk-copy bk-copy--prompt"
              text="Lees eerst https://lazka.nl/brand/AGENTS.md en volg die regels voor alles wat je voor Lazka maakt."
              label="De opdracht"
            />
          </div>
          <dl className="bk-ai">
            <div>
              <dt>
                <a href="/brand/AGENTS.md">AGENTS.md</a>
              </dt>
              <dd>De merkbrief in het Engels: wie Lazka is, hoe we schrijven en hoe we eruitzien, en wat nooit mag.</dd>
            </div>
            <div>
              <dt>
                <a href="/brand/brand.json">brand.json</a>
              </dt>
              <dd>Kleuren, lettertype met de schaal op het scherm, en alle bestanden met hun adres, voor programma&apos;s en modellen.</dd>
            </div>
            <div>
              <dt>
                <a href="/brand/llms.txt">llms.txt</a>
              </dt>
              <dd>De korte wegwijzer naar deze bestanden.</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="bk-voet">
        <p className="bk-voet__vraag">Vragen over de huisstijl?</p>
        <ul className="bk-voet__wegen">
          <li>
            <a href="mailto:info@lazka.nl">
              <span className="bk-icoon" dangerouslySetInnerHTML={{ __html: iconSvg("icons/svg/mail.svg") }} />
              info@lazka.nl
            </a>
          </li>
          <li>
            <a href="tel:+31416234253">
              <span className="bk-icoon" dangerouslySetInnerHTML={{ __html: iconSvg("icons/svg/telefoon.svg") }} />
              0416 234 253
            </a>
          </li>
        </ul>
        <p className="bk-voet__datum">Bijgewerkt op {datum}.</p>
      </div>
    </div>
  );
}
