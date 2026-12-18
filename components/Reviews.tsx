import { reviewSource, reviews } from "@/lib/content";

/**
 * Renders nothing until there are real Google reviews in lib/content.ts.
 * The ACM rule: highlight a few only next to the overall score and a link to all reviews.
 */
export function Reviews() {
  if (!reviews.length || !reviewSource) return null;
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="reviews-title" className="h2">
            Wat klanten zeggen
          </h2>
          <p>
            {reviewSource.rating.toLocaleString("nl-NL")} uit 5 op Google, {reviewSource.count} reviews.{" "}
            <a href={reviewSource.url} rel="noopener" target="_blank">
              Lees alle reviews op Google
            </a>
          </p>
        </div>
        <ul className="reviews__list">
          {reviews.map((r) => (
            <li key={r.name + r.date}>
              <blockquote>{r.text}</blockquote>
              <p>
                {r.name}, {r.date}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
