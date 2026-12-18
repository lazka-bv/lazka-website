import Link from "next/link";
import { services } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="page-head page-head--404">
      <div className="wrap">
        <h1 className="display">Deze pagina bestaat niet (meer).</h1>
        <p className="lead">De site is vernieuwd. Misschien zocht u een van deze pagina&apos;s:</p>
        <ul className="link-list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/diensten/${s.slug}`}>{s.title}</Link>
            </li>
          ))}
          <li>
            <Link href="/werkwijze">Werkwijze</Link>
          </li>
          <li>
            <Link href="/projecten">Projecten</Link>
          </li>
          <li>
            <Link href="/contact">Gratis opname aanvragen</Link>
          </li>
        </ul>
        <div className="btn-row">
          <Link href="/" className="btn btn--primary">
            Naar de homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
