"use client";

// The language (?lang=en) and the current screen (#cards, #resultado...) of
// /conoce-tu-credito live in the URL, so the browser's back button moves
// between questions and either language can be linked. The page is prerendered
// as the Spanish start screen and catches up as soon as it loads.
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
const readView = () => window.location.hash.slice(1);

export const useLang = (): Lang => useSyncExternalStore(subscribe, readLang, () => "es");
export const useView = () => useSyncExternalStore(subscribe, readView, () => "");

export function setLang(lang: Lang) {
  const url = new URL(window.location.href);
  if (lang === "en") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  window.history.replaceState(null, "", url);
  listeners.forEach((listener) => listener());
}

export function goTo(view: string) {
  if (view === readView()) return;
  const url = new URL(window.location.href);
  url.hash = view;
  window.history.pushState(null, "", url);
  listeners.forEach((listener) => listener());
}
