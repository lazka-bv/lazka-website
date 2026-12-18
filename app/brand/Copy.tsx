"use client";

import { useState } from "react";

/** A value that copies itself: a colour code or a line of text. Shows "Gekopieerd" for a moment. */
export function Copy({ text, label, className = "bk-copy" }: { text: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the text stays visible to select by hand.
    }
  }

  return (
    <button type="button" className={className} onClick={copy} title={`${label} kopiëren`}>
      <span className="bk-copy__text">{text}</span>
      <span className="bk-copy__state" aria-live="polite">
        {copied ? "Gekopieerd" : "Kopieer"}
      </span>
    </button>
  );
}
