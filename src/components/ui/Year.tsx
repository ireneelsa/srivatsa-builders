"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Current year, read on the client. Next 16's Cache Components rejects
 * an unstable `new Date()` during prerender, so the server snapshot is
 * a fixed fallback and the real year appears on hydration.
 */
export default function Year({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => fallback,
  );
  return <>{year}</>;
}
