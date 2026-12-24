"use client";

import { useEffect } from "react";

/** Microsoft Clarity project for www.morningedgesystems.com. */
const CLARITY_ID = "zy2xpf936s";

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

/** Microsoft's own snippet, run only once the visitor has chosen "Accept all". */
function loadClarity() {
  if (window.clarity) return;
  (function (c: Window, l: Document, a: "clarity", r: string, i: string) {
    c[a] =
      c[a] ||
      function (...args: unknown[]) {
        (c[a]!.q = c[a]!.q || []).push(args);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode!.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_ID);
}

/**
 * Loads Microsoft Clarity (heatmaps and session recordings) only for visitors
 * who chose "Accept all" on the cookie notice, now or on an earlier visit.
 */
export default function Clarity() {
  useEffect(() => {
    if (/(?:^|; )me_consent=all(?:;|$)/.test(document.cookie)) loadClarity();
    const onConsent = (e: Event) => {
      if ((e as CustomEvent).detail === "all") loadClarity();
    };
    window.addEventListener("me:consent", onConsent);
    return () => window.removeEventListener("me:consent", onConsent);
  }, []);
  return null;
}
