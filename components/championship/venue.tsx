"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import type { Locale } from "@/lib/i18n"

type VenueProps = {
  lang: Locale
  address?: string
  mapEmbed?: string
}

// Plain HTTP previews don't expose the Clipboard API.
function copyWithSelection(text: string) {
  const input = document.createElement("textarea")
  const focus = document.activeElement
  input.value = text
  input.className = "sr-only fixed"
  document.body.appendChild(input)
  try {
    input.select()
    return document.execCommand("copy")
  } finally {
    input.remove()
    if (focus instanceof HTMLElement) focus.focus({ preventScroll: true })
  }
}

export function Venue({ lang, address, mapEmbed }: VenueProps) {
  const [expanded, setExpanded] = useState(false)
  const [status, setStatus] = useState<"copied" | "failed" | null>(null)
  const showMap = lang === "pl" ? "Pokaż mapę" : "Show map"
  const hideMap = lang === "pl" ? "Ukryj mapę" : "Hide map"
  const copy = lang === "pl" ? "Kopiuj adres" : "Copy address"
  const copied = lang === "pl" ? "Skopiowano" : "Copied"

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(null), 3000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyAddress() {
    if (!address) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address)
        setStatus("copied")
      } else {
        setStatus(copyWithSelection(address) ? "copied" : "failed")
      }
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="mt-5 space-y-4">
      {address && (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          className="inline-flex max-w-xl items-start gap-3 leading-relaxed hover:text-primary"
        >
          <Icon name="location_on" className="mt-0.5 size-5 shrink-0 text-primary" />
          {address.replace(/(\d{2})-(\d{3}) /g, "$1\u2011$2\u00a0")}
          <Icon name="arrow_outward" className="mt-1 size-4 shrink-0 text-primary" />
        </a>
      )}
      <div className="flex flex-wrap gap-3">
        {mapEmbed && (
          <Button aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="max-sm:grow max-sm:px-3">
            <Icon name="map" />
            {expanded ? hideMap : showMap}
          </Button>
        )}
        {address && (
          <Button variant="outline" aria-live="polite" onClick={copyAddress} className="max-sm:grow max-sm:px-3">
            {status === "copied" ? <Check /> : <Copy />}
            {status === "copied" ? copied : copy}
          </Button>
        )}
      </div>
      {status === "failed" && (
        <p role="status" className="text-sm text-destructive">
          {lang === "pl" ? "Zaznacz adres i skopiuj go ręcznie." : "Select the address and copy it manually."}
        </p>
      )}
      {expanded && mapEmbed && (
        <iframe
          src={mapEmbed}
          className="aspect-video min-h-64 w-full rounded-xl border"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          title={lang === "pl" ? "Mapa dojazdu" : "Venue map"}
        />
      )}
    </div>
  )
}
