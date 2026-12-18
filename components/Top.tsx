import Link from "next/link";
import { Logo } from "./Logo";

export function Top({ page = "home" }: { page?: "home" | "contact" }) {
  const home = page === "home" ? "" : "/";
  return (
    <header className="top">
      <Link href="/" className="top__logo" aria-label="Lazka, naar de homepage">
        <Logo width={132} ink="currentColor" tagline={false} />
      </Link>
      <nav aria-label="Hoofdmenu" className="top__nav">
        <a href={`${home}#diensten`}>Diensten</a>
        <a href={`${home}#muur`}>Achter de muur</a>
        <a href={`${home}#ergste`}>Wat kan misgaan</a>
        <a href={`${home}#woorden`}>Woorden</a>
        <Link href="/contact" className="top__begin" aria-current={page === "contact" ? "page" : undefined}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
