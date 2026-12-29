"use client"

import { useState } from "react"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"

type QuestionFormProps = {
  email: string
  topics: { label: string; text: string }[]
}

export function QuestionForm({ email, topics }: QuestionFormProps) {
  const [draft, setDraft] = useState<{ body: string; href: string }>()
  const selectStyle = "mt-2 block min-h-12 w-full rounded-lg border border-input bg-background px-3 text-base font-normal hover:border-primary"

  return (
    <form
      id="pytanie"
      aria-labelledby="question-title"
      onChange={() => setDraft(undefined)}
      onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const topic = topics[Number(data.get("topic"))]
        const body = `Dzień dobry,\r\n\r\ninteresują mnie treningi dla ${data.get("who")}. ${topic.text}\r\n\r\nPozdrawiam`
        const href = `mailto:${email}?subject=${encodeURIComponent(topic.label)}&body=${encodeURIComponent(body)}`
        setDraft({ body, href })
      }}
    >
      <h2 id="question-title" className="text-2xl leading-tight font-bold tracking-tight">
        Przygotuj pytanie do klubu
      </h2>
      <p className="mt-2 leading-relaxed text-muted-foreground">
        Wybierz temat i sprawdź treść. Wiadomość wyślesz samodzielnie w swojej poczcie.
      </p>
      <label className="mt-5 block text-sm font-bold">
        Dla kogo szukasz zajęć?
        <select className={selectStyle} name="who">
          <option value="dziecka">Dla dziecka</option>
          <option value="nastolatka">Dla nastolatka</option>
          <option value="osoby dorosłej">Dla osoby dorosłej</option>
        </select>
      </label>
      <label className="mt-4 block text-sm font-bold">
        O co chcesz zapytać?
        <select className={selectStyle} name="topic">
          {topics.map((topic, index) => (
            <option key={index} value={index}>{topic.label}</option>
          ))}
        </select>
      </label>
      <Button type="submit" className="mt-5">
        Przygotuj wiadomość
        <Icon name="arrow_downward" />
      </Button>
      <div role="status">
        {draft && (
          <div
            ref={preview => preview?.scrollIntoView({ block: "nearest" })}
            className="mt-5 border-t pt-5 wrap-anywhere"
          >
            <h3 className="eyebrow mb-3">Treść wiadomości</h3>
            <p className="leading-relaxed whitespace-pre-line">{draft.body}</p>
            <a className="text-link mt-2" href={draft.href}>
              Otwórz w poczcie
              <Icon name="arrow_outward" className="size-4" />
            </a>
          </div>
        )}
      </div>
    </form>
  )
}
