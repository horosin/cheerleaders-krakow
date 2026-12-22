"use client"

import { useSyncExternalStore } from "react"

const languageChanged = "championship-language-change"

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify)
  window.addEventListener(languageChanged, notify)
  return () => {
    window.removeEventListener("popstate", notify)
    window.removeEventListener(languageChanged, notify)
  }
}

// The static export serves the same HTML for either language. Keep English
// links shareable and keep the header's year links in sync with the archive.
export function useChampionshipLanguage() {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "pl",
    () => "pl" as const
  )
}

export function setChampionshipLanguage(language: "pl" | "en") {
  const url = new URL(window.location.href)
  if (language === "en") url.searchParams.set("lang", "en")
  else url.searchParams.delete("lang")
  window.history.replaceState(null, "", url)
  window.dispatchEvent(new Event(languageChanged))
}
