"use client"

import Image from "next/image"
import { useState } from "react"
import Reveal from "@/components/Reveal"

interface FormState {
  navn: string
  sted: string
  tlf: string
  naar: string
  melding: string
}

export default function Kontakt() {
  const [form, setForm] = useState<FormState>({ navn: "", sted: "", tlf: "", naar: "", melding: "" })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const valid = form.navn.trim() && form.sted.trim() && form.melding.trim()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid) return
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) setSent(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="kontakt" id="kontakt">
      <div className="shell">
        <Reveal>
          <Image
            className="kontakt-wreath"
            src="/wreath-wide.png"
            alt=""
            aria-hidden="true"
            width={720}
            height={200}
          />
          <h2>Inviter oss på besøk!</h2>
          <p className="kontakt-sub">Send en melding, så finner vi en dato som passer.</p>
          <a className="kontakt-email" href="mailto:aiva@medvinger.no">
            aiva@medvinger.no
          </a>
          <p className="kontakt-hint">Du kan også sende oss en kort beskjed her:</p>
        </Reveal>

        {sent ? (
          <Reveal className="form-success" role="status" aria-live="polite">
            <p>
              Takk for meldingen. Jeg svarer innen et døgn.
              <span className="sign">— Aiva</span>
            </p>
          </Reveal>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="f-navn">Navn</label>
              <input
                id="f-navn"
                type="text"
                value={form.navn}
                onChange={update("navn")}
                placeholder="Ditt navn"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="f-sted">Barnehage eller skole</label>
              <input
                id="f-sted"
                type="text"
                value={form.sted}
                onChange={update("sted")}
                placeholder="Navn på barnehagen eller skolen"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="f-tlf">
                Telefonnummer<span className="opt">valgfri</span>
              </label>
              <input
                id="f-tlf"
                type="tel"
                value={form.tlf}
                onChange={update("tlf")}
                placeholder="Valgfritt"
              />
            </div>
            <div className="field">
              <label htmlFor="f-naar">
                Når kunne dere tenkt dere besøk?<span className="opt">valgfri</span>
              </label>
              <input
                id="f-naar"
                type="text"
                value={form.naar}
                onChange={update("naar")}
                placeholder="F.eks. en gang i mars"
              />
            </div>
            <div className="field">
              <label htmlFor="f-melding">Skriv noen ord</label>
              <textarea
                id="f-melding"
                value={form.melding}
                onChange={update("melding")}
                placeholder="Fortell litt om hva dere ser etter, eller bare hils — vi svarer på alt."
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={!valid || loading}>
                {loading ? "Sender…" : "Send melding"} <span className="btn-arrow" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
