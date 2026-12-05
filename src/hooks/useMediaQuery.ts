"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Reads a media query as an external store rather than mirroring it
 * into state inside an effect. Keeps React 19's set-state-in-effect
 * rule happy and gives a correct SSR snapshot (always false on server).
 */
export default function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
