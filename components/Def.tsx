import { words } from "@/lib/concept";

/** A word explained in the margin, the way a dictionary runs alongside a book. */
export function Def({ id }: { id: string }) {
  const w = words[id];
  if (!w) return null;
  return (
    <aside className="def" aria-label={`Wat is ${w.term.toLowerCase()}?`}>
      <dfn>{w.term}</dfn>
      <p>{w.text}</p>
      <a href={`#woord-${id}`}>In de woordenlijst</a>
    </aside>
  );
}
