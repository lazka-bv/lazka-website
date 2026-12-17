"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./Icons";
import { site } from "@/lib/site";

/**
 * The request goes out as an email from the visitor's own mail app, to the info address.
 * No data is stored on the website. To deliver it straight to the inbox instead,
 * swap this for a form backend or an email service.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `Offerteaanvraag: ${get("soort")}, ${get("naam")}`;
    const body = [
      `Naam: ${get("naam")}`,
      `E-mail: ${get("email")}`,
      `Telefoon: ${get("telefoon") || "-"}`,
      `Soort project: ${get("soort")}`,
      `Plaats: ${get("plaats") || "-"}`,
      "",
      "Mijn plannen:",
      get("plannen"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact__form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="naam">Naam</label>
        <input id="naam" name="naam" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">E-mailadres</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="telefoon">
          Telefoonnummer <small>(niet verplicht)</small>
        </label>
        <input id="telefoon" name="telefoon" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="plaats">
          Plaats van het project <small>(niet verplicht)</small>
        </label>
        <input id="plaats" name="plaats" autoComplete="address-level2" />
      </div>
      <div className="field">
        <label htmlFor="soort">Soort project</label>
        <select id="soort" name="soort" required defaultValue="">
          <option value="" disabled>
            Maak een keuze
          </option>
          <option>Bouw</option>
          <option>Renovatie</option>
          <option>Elektrotechniek</option>
          <option>Anders / weet ik nog niet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="plannen">Uw plannen</label>
        <textarea id="plannen" name="plannen" required />
      </div>
      <div>
        <button type="submit" className="btn btn--dark">
          Aanvraag versturen
          <Arrow />
        </button>
      </div>
      <p className="form-note">
        Uw e-mailprogramma opent met uw aanvraag erin; u verstuurt hem zelf naar {site.email}. We gebruiken uw gegevens alleen om uw aanvraag te
        behandelen, zie de <a href="/privacy">privacyverklaring</a>.
      </p>
      {sent && (
        <div className="form-done" role="status">
          <p>
            <strong>Uw e-mailprogramma is geopend.</strong> Druk daar op verzenden.
          </p>
          <p>
            Opent er niets? Mail dan naar <a href={`mailto:${site.email}`}>{site.email}</a> of bel <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
