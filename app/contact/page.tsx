import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, Pin } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact en offerte aanvragen",
  description: "Vraag gratis en vrijblijvend een offerte aan bij Lazka in Drunen. U hoort binnen één werkdag van ons.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-head copper">
        <h1 className="display h1">Vertel ons wat u wilt bouwen.</h1>
        <p className="lead">We komen bij u kijken, gratis en vrijblijvend. U hoort binnen één werkdag van ons.</p>
      </section>
      <section className="section contact">
        <ContactForm />
        <div className="contact__aside">
          <div>
            <h2>Direct contact</h2>
            <p>
              <a className="phone-link" href={site.phoneHref} style={{ paddingInline: 0 }}>
                <Phone size={20} />
                {site.phone}
              </a>
              <br />
              <a className="phone-link" href={`mailto:${site.email}`} style={{ paddingInline: 0, paddingTop: 0 }}>
                <Mail size={20} />
                {site.email}
              </a>
            </p>
          </div>
          <div>
            <h2>Kantoor</h2>
            <p style={{ display: "flex", gap: 10 }}>
              <Pin size={20} />
              <span>
                Lazka B.V.
                <br />
                {site.street}
                <br />
                {site.postalCode} {site.city}
              </span>
            </p>
          </div>
          <div>
            <h2>Openingstijden</h2>
            <dl className="hours">
              {site.hours.map(([d, h]) => (
                <div key={d}>
                  <dt>{d}</dt>
                  <dd>{h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
