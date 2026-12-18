import { Plus } from "./Icons";

export function Faq({ items, title = "Veelgestelde vragen" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <div className="faq">
      <h2 className="h2">{title}</h2>
      <div className="faq__list">
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
