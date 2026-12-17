import Link from "next/link";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "50vh", justifyContent: "center" }}>
      <h1 className="display h2">Deze pagina bestaat niet (meer).</h1>
      <p>De site is vernieuwd. Alles wat u zocht, vindt u vanaf de homepage.</p>
      <div className="btn-row">
        <Link href="/" className="btn btn--dark">
          Naar de homepage
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
