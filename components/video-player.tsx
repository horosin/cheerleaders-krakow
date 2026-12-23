"use client"

import { useState } from "react"

import { Icon } from "@/components/icon"
import type { Locale } from "@/lib/i18n"

export function VideoPoster({ src }: { src: string }) {
  return (
    <div className="video-still grid aspect-video place-items-center">
      <img className="absolute inset-0" alt="" src={src} loading="lazy" />
      <span className="relative grid size-14 place-items-center rounded-full bg-white pl-1 text-primary transition-colors group-hover:bg-primary group-hover:text-white group-focus-visible:bg-primary group-focus-visible:text-white md:size-16">
        <Icon name="play_arrow" className="size-6 fill-current" />
      </span>
    </div>
  )
}

type VideoPlayerProps = {
  youtubeId: string
  title: string
  lang: Locale
  poster?: string
}

export function VideoPlayer({ youtubeId, title, lang, poster }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const play = lang === "pl" ? "Odtwórz film" : "Play video"

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-xl bg-black"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        ref={player => player?.focus({ preventScroll: true })}
      />
    )
  }

  // The link also works before hydration and when opened in a new tab.
  return (
    <a
      href={`https://www.youtube.com/watch?v=${youtubeId}`}
      className="group block rounded-xl"
      aria-label={`${play} · ${title} (YouTube)`}
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        setPlaying(true)
      }}
    >
      <VideoPoster src={poster || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} />
    </a>
  )
}
