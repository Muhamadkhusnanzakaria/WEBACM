"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Tahun berjalan, dihitung di browser agar kompatibel dengan Cache Components. */
export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => "",
  );

  return <span suppressHydrationWarning>{year}</span>;
}