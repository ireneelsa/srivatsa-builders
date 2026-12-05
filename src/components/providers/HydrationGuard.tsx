"use client";

import { useEffect } from "react";

/**
 * Failsafe for the blank-page class of bug.
 *
 * Motion renders its `initial` state into the server HTML as an inline
 * style — opacity: 0.001. If the client bundle never runs (blocked dev
 * origin, a chunk 404, an extension breaking hydration, JS disabled)
 * nothing ever turns it back on and the page looks empty even though all
 * the text is sitting right there in the DOM.
 *
 * An inline script in <head> starts a timer; this component clears it as
 * soon as React is alive. If the timer ever fires, CSS force-reveals
 * everything. Degrade to visible, never to blank.
 */
export default function HydrationGuard() {
  useEffect(() => {
    const w = window as unknown as { __hydrationWatch?: number };
    if (w.__hydrationWatch) clearTimeout(w.__hydrationWatch);
    document.documentElement.classList.remove("hydration-failed");
  }, []);

  return null;
}
