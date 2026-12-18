import Image from "next/image";
import Link from "next/link";
import { Phone } from "./Icons";
import { site } from "@/lib/site";

/** The closing call to action, with the Lazka bus: "We are builders" is written on it. */
export function CtaBand({ soort }: { soort?: string }) {
  const href = soort ? `/contact?soort=${encodeURIComponent(soort)}` : "/contact";
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta__grid">
        <div className="cta__text">
          <h2 id="cta-title" className="h2">
            Vertel ons wat u wilt bouwen.
          </h2>
          <p>We komen bij u kijken, gratis en vrijblijvend. U hoort binnen één werkdag van ons.</p>
          <div className="btn-row">
            <Link href={href} className="btn btn--primary">
              Gratis opname aanvragen
            </Link>
            <a href={site.phoneHref} className="btn btn--line-light">
              <Phone size={18} />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <figure className="cta__photo">
          <Image src="/images/lazka-bus.jpg" alt="De zwarte Lazka-bus met de tekst We are builders, bij een bouwplaats" width={440} height={230} />
        </figure>
      </div>
    </section>
  );
}
