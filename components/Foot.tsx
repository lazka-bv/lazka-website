import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Foot() {
  return (
    <footer className="foot">
      <Logo width={180} ink="currentColor" />
      <address>
        {site.name}, {site.street}, {site.postalCode} {site.city}
      </address>
      <p>
        KvK {site.kvk}
        <br />
        BTW {site.btw}
      </p>
      <a href="/privacy">Privacyverklaring</a>
    </footer>
  );
}
