"use client";

// Language of /conoce-tu-credito, kept in the URL (?lang=en) so either version
// can be linked. The page is prerendered in Spanish; an English link switches
// as soon as it loads in the browser.
import { useSyncExternalStore } from "react";
import type { Lang } from "@/lib/credito/logic";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

const readLang = (): Lang => (new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "es");

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, readLang, () => "es");
}

export function setLang(lang: Lang) {
  const url = new URL(window.location.href);
  if (lang === "en") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  window.history.replaceState(window.history.state, "", url);
  listeners.forEach((listener) => listener());
}
