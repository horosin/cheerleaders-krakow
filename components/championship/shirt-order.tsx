"use client"

import Image from "next/image"
import { useRef, useState, type FormEvent } from "react"
import { Copy, Mail, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { getShirts } from "@/lib/content"
import type { Locale } from "@/lib/i18n"

const colors = ["black", "white"] as const
const sizes = {
  kids: [
    ["3–4", 32, 44, "110–122"],
    ["5–6", 35, 49, "122–128"],
    ["7–8", 38, 52, "128–134"],
    ["9–11", 41, 58, "134–140"],
    ["12–14", 43, 61, "146–152"],
  ],
  adult: [
    ["XS", 48, 68], ["S", 51, 70], ["M", 53, 72],
    ["L", 56, 74], ["XL", 58, 76], ["XXL", 61, 78],
  ],
} as const

const field = "min-h-11 w-full rounded-lg border border-input bg-background px-3 font-normal focus:border-primary"
type Props = { lang: Locale; shirts: ReturnType<typeof getShirts>; recipient: string }

export function ShirtOrder({ lang, shirts, recipient }: Props) {
  const pl = lang === "pl"
  const labels = {
    black: pl ? "Czarna" : "Black",
    white: pl ? "Biała" : "White",
    kids: pl ? "Dzieci" : "Children",
    adult: pl ? "Dorośli" : "Adults",
    team: pl ? "Nazwa drużyny" : "Team name",
    contact: pl ? "Osoba do kontaktu" : "Contact name",
    email: pl ? "Adres e-mail" : "Email address",
    billing: pl ? "Dane do faktury" : "Billing details",
    total: pl ? "Razem" : "Total",
    review: pl ? "Sprawdź zamówienie" : "Review order",
  }
  const [values, setValues] = useState<Record<string, string>>({})
  const [draft, setDraft] = useState({ subject: "", body: "" })
  const [copyStatus, setCopyStatus] = useState("")
  const dialog = useRef<HTMLDialogElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)
  const price = (amount: number) => pl ? amount + " zł" : "PLN " + amount
  const lines: string[] = []
  let count = 0
  for (const group of ["kids", "adult"] as const) {
    for (const [size] of sizes[group]) {
      for (const color of colors) {
        const quantity = Number(values[`${group}-${size}-${color}`])
        if (!Number.isSafeInteger(quantity) || quantity <= 0) continue
        count += quantity
        lines.push(`${labels[group]} · ${size} · ${labels[color]} × ${quantity}`)
      }
    }
  }
  const total = `${count} × ${price(shirts.pricePLN)} = ${price(count * shirts.pricePLN)}`

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!count) return
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key)).trim()
    const subject = `${shirts.title} – ${value("team")}`
    const body = [
      subject, labels.contact + ": " + value("contact"), labels.email + ": " + value("email"),
      "", ...lines, "", labels.total + ": " + total, "", labels.billing, value("billing"),
    ].join("\r\n")
    setDraft({ subject, body })
    setCopyStatus("")
    dialog.current?.showModal()
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.body)
      setCopyStatus(pl ? "Skopiowano." : "Copied.")
    } catch {
      message.current?.select()
      setCopyStatus(pl ? "Skopiuj zaznaczony tekst." : "Copy the selected text.")
    }
  }

  return (
    <div className="site-wrap section-pad grid items-start gap-10 lg:grid-cols-[4fr_5fr] lg:gap-16">
      <aside className="space-y-5 lg:sticky lg:top-28">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl">
          {colors.map(color => (
            <figure key={color} className="bg-secondary">
              <Image src={shirts[color]} alt={pl ? "Przód koszulki ICCK 2027" : "ICCK 2027 T-shirt front"} width={818} height={818} />
              <figcaption className="py-3 text-center font-bold">{labels[color]}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-2xl font-extrabold">
          {price(shirts.pricePLN)} <span className="text-base font-medium">{pl ? "brutto za sztukę" : "per shirt, incl. VAT"}</span>
        </p>
        <p>{shirts.payment}</p>
        <p className="text-sm text-muted-foreground">
          {pl ? "Wizualizacja przodu koszulki. Projekt nadruku na plecach jest w przygotowaniu." : "Front preview. The back print is still being finalised."}
        </p>
      </aside>

      <form className="min-w-0 space-y-7" onSubmit={review}>
        <div>
          <h2 className="text-2xl font-extrabold">{pl ? "Liczba koszulek" : "Shirt quantities"}</h2>
          <p className="mt-2 text-muted-foreground">
            {pl ? "Wpisz liczbę sztuk przy wybranych rozmiarach. Porównaj wymiary z koszulką rozłożoną na płasko. Zmierz szerokość pod pachami i długość od ramienia do dołu." : "Enter quantities for the sizes you need. Lay a shirt flat and measure across the chest from armpit to armpit and from shoulder to hem."}
          </p>
        </div>
        {(["kids", "adult"] as const).map(group => (
          <table key={group} className="w-full text-center text-sm tabular-nums">
            <caption className="pb-2 text-left text-xl font-bold">{labels[group]}</caption>
            <thead className="bg-secondary">
              <tr>
                <th className="rounded-l-lg py-3">{group === "kids" ? (pl ? "Wiek" : "Age") : (pl ? "Rozmiar" : "Size")}</th>
                <th className="text-xs">{pl ? "Szer. × dł." : "Width × length"}<br />(cm)</th>
                {colors.map(color => <th key={color} className="w-[23%] last:rounded-r-lg">{labels[color]}</th>)}
              </tr>
            </thead>
            <tbody>
              {sizes[group].map(([size, width, length, height]) => (
                <tr key={size} className="border-b">
                  <th scope="row" className="py-2">
                    {size}
                    {height && <span className="block text-xs font-normal text-muted-foreground">
                      <span className="sr-only">{pl ? "Wzrost " : "Height "}</span>{height} cm
                    </span>}
                  </th>
                  <td>{width} × {length}</td>
                  {colors.map(color => {
                    const id = `${group}-${size}-${color}`
                    return (
                      <td key={id} className="p-1">
                        <input type="text" inputMode="numeric" pattern="[0-9]+" maxLength={4} placeholder="0"
                          aria-label={`${labels[group]} ${size} · ${labels[color]}`}
                          className={field + " text-center text-base"}
                          value={values[id] ?? ""}
                          onChange={event => setValues({ ...values, [id]: event.target.value })} />
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 text-xl font-bold">{pl ? "Dane zamawiającego" : "Team details"}</legend>
          {(["team", "contact", "email"] as const).map(key => (
            <label key={key} className={key === "team" ? "font-bold sm:col-span-2" : "font-bold"}>
              {labels[key]}
              <input name={key} required type={key === "email" ? "email" : "text"} pattern=".*\S.*"
                maxLength={100} autoComplete={{ team: "organization", contact: "name", email: "email" }[key]}
                className={field + " mt-1"} />
            </label>
          ))}
          <label className="font-bold sm:col-span-2">
            {labels.billing}
            <span className="block text-sm font-normal text-muted-foreground">
              {pl ? "Nazwa lub imię i nazwisko, adres i NIP (jeśli dotyczy)" : "Name or organisation, address and tax ID (if applicable)"}
            </span>
            <textarea name="billing" required maxLength={400} rows={3} className={field + " mt-2 py-2"}
              onChange={event => event.target.setCustomValidity(event.target.value.trim() ? "" : labels.billing)} />
          </label>
        </fieldset>
        <div className="space-y-4 rounded-2xl bg-secondary p-5">
          <p aria-live="polite" className="flex flex-wrap justify-between gap-2 text-lg font-bold">
            <span>{labels.total}</span><span>{total}</span>
          </p>
          <p className="text-sm">{count
            ? (pl ? "Po sprawdzeniu zamówienia wyślij je e-mailem do Cheerleaders Kraków." : "After reviewing your order, email it to Cheerleaders Kraków.")
            : (pl ? "Wybierz przynajmniej jedną koszulkę." : "Select at least one shirt.")}</p>
          <Button type="submit" size="lg" className="w-full" disabled={!count}>{labels.review}</Button>
        </div>
      </form>

      <dialog ref={dialog} aria-labelledby="review-title" className="fixed inset-0 m-auto w-[min(94%,34rem)] rounded-2xl bg-background p-5 text-foreground backdrop:bg-black/50">
        <div className="flex items-center justify-between">
          <h2 id="review-title" className="text-xl font-bold">{labels.review}</h2>
          <Button variant="ghost" size="icon" aria-label={pl ? "Zamknij" : "Close"} onClick={() => dialog.current?.close()}><X /></Button>
        </div>
        <p className="my-3">{pl ? "Zamówienie nie zostało jeszcze wysłane. Wyślij poniższą wiadomość na adres " : "Your order hasn’t been sent yet. Send the message below to "}<strong className="break-all">{recipient}</strong>.</p>
        <textarea readOnly ref={message} aria-label={pl ? "Treść zamówienia" : "Order text"} value={draft.body} className={field + " h-[36dvh] py-3 text-sm"} />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => {
            window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
          }}><Mail />{pl ? "Otwórz pocztę" : "Open email app"}</Button>
          <Button variant="outline" onClick={copy}><Copy />{pl ? "Kopiuj treść" : "Copy message"}</Button>
        </div>
        <p role="status">{copyStatus}</p>
      </dialog>
    </div>
  )
}
