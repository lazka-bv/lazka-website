"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "./Icons";
import { site } from "@/lib/site";

const soorten = ["Bouw", "Renovatie", "Elektrotechniek", "Weet ik nog niet"];

/**
 * The request goes out as an email from the visitor's own mail app, to the info address.
 * Nothing is stored on the website. To deliver it straight to the inbox instead,
 * replace the mailto at the end of `onSubmit` with a POST to a form backend; the rest stays.
 */
export function ContactForm() {
  const [soort, setSoort] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("soort");
    if (fromUrl && soorten.includes(fromUrl)) setSoort(fromUrl);
  }, []);

  useEffect(() => {
    if (message) doneRef.current?.focus();
  }, [message]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      `Soort werk: ${get("soort") || "-"}`,
      `Pand: ${get("pand") || "-"}`,
      `Plaats of postcode: ${get("plaats") || "-"}`,
      `Wanneer: ${get("wanneer") || "-"}`,
      "",
      "Mijn plannen:",
      get("plannen"),
      "",
      `Naam: ${get("naam")}`,
      `Telefoon: ${get("telefoon") || "-"}`,
      `E-mail: ${get("email")}`,
      `Liefst benaderd per: ${get("contact") || "-"}`,
    ];
    const subject = `Aanvraag opname: ${get("soort") || "project"}, ${get("naam")}`;
    const body = lines.join("\n");
    setMessage(`Onderwerp: ${subject}\n\n${body}`);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <fieldset className="field">
        <legend>Waar gaat het om?</legend>
        <div className="chips">
          {soorten.map((s) => (
            <label key={s} className="chip">
              <input type="radio" name="soort" value={s} checked={soort === s} onChange={() => setSoort(s)} required />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>
          Soort pand <small>niet verplicht</small>
        </legend>
        <div className="chips">
          {["Woning", "Bedrijfspand"].map((s) => (
            <label key={s} className="chip">
              <input type="radio" name="pand" value={s} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="plannen">Uw plannen</label>
        <p className="field__hint" id="plannen-hint">
          Een paar zinnen is genoeg. Bijvoorbeeld: een aanbouw aan de achterkant, en de groepenkast moet uitgebreid worden.
        </p>
        <textarea id="plannen" name="plannen" rows={5} required aria-describedby="plannen-hint" />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="plaats">
            Plaats of postcode <small>niet verplicht</small>
          </label>
          <input id="plaats" name="plaats" autoComplete="postal-code" />
        </div>
        <div className="field">
          <label htmlFor="wanneer">
            Wanneer wilt u beginnen? <small>niet verplicht</small>
          </label>
          <select id="wanneer" name="wanneer" defaultValue="">
            <option value="">Maak een keuze</option>
            <option>Zo snel mogelijk</option>
            <option>Binnen 3 maanden</option>
            <option>Over 3 tot 12 maanden</option>
            <option>Weet ik nog niet</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="naam">Naam</label>
        <input id="naam" name="naam" autoComplete="name" required />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="telefoon">
            Telefoonnummer <small>niet verplicht</small>
          </label>
          <input id="telefoon" name="telefoon" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mailadres</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <fieldset className="field">
        <legend>
          Hoe neemt u liefst contact op? <small>niet verplicht</small>
        </legend>
        <div className="chips">
          {["Bellen", "Mailen"].map((s) => (
            <label key={s} className="chip">
              <input type="radio" name="contact" value={s} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form__submit">
        <button type="submit" className="btn btn--primary">
          Aanvraag versturen
        </button>
        <p className="form__note">
          Uw e-mailprogramma opent met de aanvraag erin; u verstuurt hem zelf naar {site.email}. We gebruiken uw gegevens alleen voor uw aanvraag
          (<a href="/privacy">privacyverklaring</a>).
        </p>
      </div>

      {message && (
        <div className="form__done" role="status" tabIndex={-1} ref={doneRef}>
          <p className="form__done-title">
            <Check size={20} />
            Uw e-mailprogramma is geopend. Druk daar op verzenden.
          </p>
          <p>
            Opent er niets? Kopieer de aanvraag en mail hem naar <a href={`mailto:${site.email}`}>{site.email}</a>, of bel ons op{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a>.
          </p>
          <button type="button" className="btn btn--line btn--small" onClick={copy}>
            {copied ? "Gekopieerd" : "Aanvraag kopiëren"}
          </button>
        </div>
      )}
    </form>
  );
}
