import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { Clock, Mail, Phone, Pin } from "@/components/Icons";
import { Maatlijn } from "@/components/Maatlijn";
import { intakePoints, intakeSpans } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gratis opname aanvragen",
  description: "Vraag gratis en vrijblijvend een opname aan bij Lazka in Drunen. U hoort binnen één werkdag van ons, de offerte volgt binnen 5 werkdagen.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-head page-head--short">
        <div className="wrap">
          <Breadcrumbs trail={[["/contact", "Contact"]]} />
          <h1 className="display">Gratis opname aanvragen</h1>
          <p className="lead">Vertel ons kort wat u wilt. U hoort binnen één werkdag van ons, en we komen gratis en vrijblijvend bij u kijken.</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap contact">
          <ContactForm />
          <aside className="contact__aside" aria-label="Direct contact">
            <div className="contact__block">
              <h2 className="h3">Liever direct contact?</h2>
              <a className="contact__phone" href={site.phoneHref}>
                <Phone size={22} />
                {site.phoneDisplay}
              </a>
              <a className="link-icon" href={`mailto:${site.email}`}>
                <Mail size={18} />
                {site.email}
              </a>
            </div>
            <div className="contact__block">
              <h2 className="h3">Wat er daarna gebeurt</h2>
              <Maatlijn caption="Wat er na uw aanvraag gebeurt" points={intakePoints} spans={intakeSpans} total="Gratis en vrijblijvend" />
            </div>
            <div className="contact__block">
              <h2 className="h3">Kantoor</h2>
              <a className="link-icon" href={site.mapsUrl} rel="noopener" target="_blank">
                <Pin size={18} />
                <span>
                  {site.street}, {site.postalCode} {site.city}
                </span>
              </a>
              <dl className="hours">
                {site.hours.map(([d, h]) => (
                  <div key={d}>
                    <dt>
                      <Clock size={16} />
                      {d}
                    </dt>
                    <dd>{h}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
