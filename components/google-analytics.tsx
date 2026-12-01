"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { analyticsPageView, analyticsPreference } from "@/lib/analytics"

const measurementId = "G-65V919H57H"
const disabledFlag = `ga-disable-${measurementId}` as const

declare global {
  interface Window {
    [disabledFlag]?: boolean
    dataLayer: unknown[]
    gtag?: (
      command: "js" | "config" | "event",
      target: string | Date,
      config?: Record<string, string | number | boolean>
    ) => void
  }
}

function syncAnalytics(hostname: string, preference: string | null) {
  if (window.location.hostname.replace(/^www\./, "") !== hostname.replace(/^www\./, "")) return
  const view = analyticsPageView(preference, window.location.href, document.title, document.referrer)
  window[disabledFlag] = !view
  if (!view) return

  if (!window.gtag) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params -- The Google tag consumes the arguments object.
      window.dataLayer.push(arguments)
    }
    window.gtag("js", new Date())
    window.gtag("config", measurementId, { ...view, send_page_view: false, allow_google_signals: false })
    const script = document.createElement("script")
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    script.async = true
    document.head.append(script)
  }

  window.gtag("event", "page_view", view)
}

function savedPreference() {
  try {
    return localStorage.getItem(analyticsPreference)
  } catch {
    return undefined
  }
}

export function GoogleAnalytics({ hostname }: { hostname: string }) {
  const pathname = usePathname()
  const checkbox = useRef<HTMLInputElement>(null)
  const preference = useRef<string | null>(null)

  useEffect(() => {
    const refresh = () => {
      const saved = savedPreference()
      if (saved !== undefined) preference.current = saved
      if (checkbox.current) checkbox.current.checked = preference.current === "yes"
      syncAnalytics(hostname, preference.current)
    }

    const onStorage = (event: StorageEvent) => {
      if (event.storageArea === window.localStorage &&
        (event.key === analyticsPreference || event.key === null)) refresh()
    }

    window.addEventListener("storage", onStorage)
    refresh()
    return () => window.removeEventListener("storage", onStorage)
  }, [hostname, pathname])

  return (
    <details className="club-analytics">
      <summary>Ustawienia analityki</summary>
      <label>
        <input ref={checkbox} type="checkbox" onChange={(event) => {
          preference.current = event.currentTarget.checked ? "yes" : "no"
          try {
            localStorage.setItem(analyticsPreference, preference.current)
          } catch {
            // The choice still applies while the page is open.
          }
          syncAnalytics(hostname, preference.current)
        }} />
        Zezwalam na statystyki odwiedzin (Google Analytics)
      </label>
    </details>
  )
}
