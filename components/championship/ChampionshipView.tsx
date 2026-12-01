"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import type { ChampionshipPage, ChampionshipSection } from "@/lib/content/types"
import { formatDateRange } from "@/lib/content/date"
import { Action, TextLink } from "@/components/club-ui"

type SectionView = ChampionshipSection & { bodyHtml: string }
type ChampionshipContent = {
  page: ChampionshipPage & { richTextHtml?: string }
  sections: SectionView[]
}

type ChampionshipViewProps = {
  pl: ChampionshipContent
  en: ChampionshipContent
  archive: { href: string; label: string; current: boolean }[]
}

function getYouTubeEmbedUrl(videoUrl?: string) {
  if (!videoUrl?.trim()) return null

  try {
    const parsed = new URL(videoUrl.trim())
    const hostname = parsed.hostname.replace(/^www\./, "")
    let videoId = ""

    if (hostname === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? ""
    } else if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") ?? ""
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        videoId = parsed.pathname.split("/")[2] ?? ""
      }
    }

    if (!videoId) return null
    return `https://www.youtube.com/embed/${videoId}`
  } catch {
    return null
  }
}

const labels = {
  pl: {
    language: "Język", polish: "Polski", english: "English", contents: "Na tej stronie",
    archive: "Edycje mistrzostw", more: "Więcej informacji", video: "Wideorelacja",
    soon: "Wideorelacja będzie dostępna wkrótce.", youtube: "Otwórz na YouTube",
    address: "Adres", copy: "Kopiuj adres", copied: "Skopiowano", failed: "Nie udało się skopiować adresu.",
    showMap: "Pokaż mapę", showVideo: "Odtwórz wideorelację",
  },
  en: {
    language: "Language", polish: "Polski", english: "English", contents: "On this page",
    archive: "Championship editions", more: "More information", video: "Video report",
    soon: "Video coverage will be available soon.", youtube: "Open on YouTube",
    address: "Address", copy: "Copy address", copied: "Copied", failed: "Could not copy the address.",
    showMap: "Show map", showVideo: "Play the video",
  },
}

function LazyEmbed({ src, title, action, video = false }: { src: string; title: string; action: string; video?: boolean }) {
  const [shown, setShown] = useState(false)
  return shown ? (
    <iframe
      className="champ-embed"
      src={src}
      title={title}
      referrerPolicy={video ? "strict-origin-when-cross-origin" : "no-referrer-when-downgrade"}
      allow={video ? "encrypted-media; picture-in-picture; web-share" : undefined}
      allowFullScreen
    />
  ) : (
    <button className="club-inline-button" type="button" onClick={() => setShown(true)}>{action} <ArrowDownRight size={17} aria-hidden="true" /></button>
  )
}

function Address({ address, language }: { address: string; language: "pl" | "en" }) {
  const [status, setStatus] = useState<"copied" | "failed">()
  const t = labels[language]
  return (
    <div className="champ-address">
      <address><strong>{t.address}</strong><br />{address}</address>
      <button className="club-inline-button" type="button" onClick={async () => {
        try {
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(address)
          } else {
            const field = document.createElement("textarea")
            field.value = address
            document.body.append(field)
            field.select()
            const copied = document.execCommand("copy")
            field.remove()
            if (!copied) throw new Error(t.failed)
          }
          setStatus("copied")
        } catch {
          setStatus("failed")
        }
      }}>{t.copy}</button>
      {status && <span role="status">{t[status]}</span>}
    </div>
  )
}

export function ChampionshipView({ pl, en, archive }: ChampionshipViewProps) {
  const [lang, setLang] = useState<"pl" | "en">("pl")
  const { page, sections } = lang === "pl" ? pl : en
  const t = labels[lang]
  const videoUrl = page.videoUrl?.trim() || (lang === "pl" ? en : pl).page.videoUrl?.trim()
  const videoEmbed = getYouTubeEmbedUrl(videoUrl)
  const date = page.dateStart && formatDateRange(
    page.dateStart, page.dateEnd || page.dateStart, lang === "pl" ? "pl-PL" : "en-US",
  )
  return (
    <div lang={lang}>
      <header className="champ-banner">
        <div className="club-wrap">
          <div className="champ-banner-top">
            {page.eyebrow && page.eyebrow !== page.title && <p className="club-kicker"><ArrowDownRight size={17} aria-hidden="true" />{page.eyebrow}</p>}
            <div className="champ-language" role="group" aria-label={t.language}>
              <button type="button" lang="pl" aria-pressed={lang === "pl"} onClick={() => setLang("pl")}>{t.polish}</button>
              <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>{t.english}</button>
            </div>
          </div>
          <h1 className="club-display">{page.title}</h1>
          <div className="champ-banner-date">
            {page.subtitle ? <span>{page.subtitle}</span> : <>
              {date && <time dateTime={page.dateStart}>{date}</time>}
              {page.location && <span>{page.location}</span>}
            </>}
          </div>
          {!!page.ctas?.length && <div className="club-action-row">{page.ctas.map((cta) => <Action key={cta.href} href={cta.href} secondary={cta.variant === "secondary"}>{cta.label}</Action>)}</div>}
        </div>
      </header>

      {archive.length > 0 && <nav aria-label={t.archive} className="champ-archive">
        <div className="club-wrap">
          <p>{t.archive}</p>
          <ul role="list">{archive.map((entry) => <li key={entry.href}><a href={entry.href} aria-current={entry.current ? "page" : undefined}>{entry.label}</a></li>)}</ul>
        </div>
      </nav>}

      <div className="club-wrap club-section champ-grid">
        <aside>
          <nav aria-label={t.contents} className="champ-contents">
            <h2>{t.contents}</h2>
            {sections.map((section) => <TextLink key={section.id} href={`#${section.id}`}>{section.navLabel || section.title}</TextLink>)}
            <TextLink href="#video-report">{t.video}</TextLink>
            {page.richTextHtml && <TextLink href="#more">{t.more}</TextLink>}
          </nav>
          {page.sidebarHelp?.title && <div className="champ-help">
            <h2>{page.sidebarHelp.title}</h2>
            <p>{page.sidebarHelp.description}</p>
            {page.sidebarHelp.ctaHref && <TextLink href={page.sidebarHelp.ctaHref}>{page.sidebarHelp.ctaLabel}</TextLink>}
          </div>}
        </aside>
        <div className="champ-body">
          {sections.map((section) => (
            <section id={section.id} key={section.id} className="champ-section">
              <h2 className="club-heading">{section.title}</h2>
              {section.bodyHtml && <div className="prose club-prose" dangerouslySetInnerHTML={{ __html: section.bodyHtml }} />}
              {!!section.cards?.length && <ul className="champ-files" role="list">
                {section.cards.map((card) => {
                  const href = card.file || card.href
                  const details = <><strong>{card.title}</strong><span>{card.description}</span>{card.meta && <small>{card.meta}</small>}</>
                  return <li key={card.title}>{href ? <a href={href}>{details}<ArrowUpRight size={19} aria-hidden="true" /></a> : <div>{details}</div>}</li>
                })}
              </ul>}
              {section.address && <Address key={lang} address={section.address} language={lang} />}
              {section.mapEmbed && <LazyEmbed key={section.mapEmbed} src={section.mapEmbed} title={section.title} action={t.showMap} />}
              {section.image && <Image src={section.image} alt="" width={1000} height={600} unoptimized className="article-cms-photo" />}
            </section>
          ))}
          <section className="champ-section" id="video-report">
            <h2 className="club-heading">{t.video}</h2>
            {videoEmbed && videoUrl ? <>
              <LazyEmbed key={videoEmbed} src={videoEmbed} title={t.video} action={t.showVideo} video />
              <TextLink href={videoUrl}>{t.youtube}</TextLink>
            </> : <p>{t.soon}</p>}
          </section>
          {page.richTextHtml && <section className="champ-section" id="more">
            <h2 className="club-heading">{t.more}</h2>
            <div className="prose club-prose" dangerouslySetInnerHTML={{ __html: page.richTextHtml }} />
          </section>}
        </div>
      </div>
    </div>
  )
}
