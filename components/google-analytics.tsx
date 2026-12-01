"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const GA_MEASUREMENT_ID = "G-65V919H57H"

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (
      command: "js" | "config" | "event",
      targetIdOrName: string | Date,
      config?: Record<string, string | number | boolean>
    ) => void
  }
}

function trackPageView() {
  window.gtag?.("event", "page_view", {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  })
}

export function GoogleAnalytics({ hostname }: { hostname: string }) {
  const pathname = usePathname()

  useEffect(() => {
    if (window.location.hostname.replace(/^www\./, "") !== hostname.replace(/^www\./, "")) return

    const initialize = () => {
      if (window.gtag) return
      window.dataLayer = window.dataLayer || []
      window.gtag = function () {
        // eslint-disable-next-line prefer-rest-params -- The Google tag consumes the standard arguments object.
        window.dataLayer.push(arguments)
      }
      window.gtag("js", new Date())
      window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false })
      trackPageView()

      const script = document.createElement("script")
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
      script.async = true
      document.head.append(script)
    }
    const timer = window.setTimeout(initialize, 800)
    return () => window.clearTimeout(timer)
  }, [hostname])

  useEffect(() => {
    if (pathname) trackPageView()
  }, [pathname])

  return null
}
