import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { navn, sted, tlf, naar, melding } = await request.json()

  if (!navn?.trim() || !sted?.trim() || !melding?.trim()) {
    return NextResponse.json({ error: "Mangler påkrevde felt" }, { status: 400 })
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY

  if (!RESEND_API_KEY) {
    // Logg til konsoll i dev, returner success slik at UI fungerer
    console.log("--- Ny henvendelse fra medvinger.no ---")
    console.log(`Navn: ${navn}`)
    console.log(`Sted: ${sted}`)
    if (tlf) console.log(`Tlf: ${tlf}`)
    if (naar) console.log(`Når: ${naar}`)
    console.log(`Melding:\n${melding}`)
    return NextResponse.json({ ok: true })
  }

  const body = [
    `Navn: ${navn}`,
    `Sted: ${sted}`,
    tlf ? `Telefon: ${tlf}` : null,
    naar ? `Når: ${naar}` : null,
    "",
    melding,
  ]
    .filter((l) => l !== null)
    .join("\n")

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "medvinger <noreply@medvinger.no>",
      to: ["aiva@medvinger.no"],
      subject: `Ny henvendelse fra ${navn} (${sted})`,
      text: body,
    }),
  })

  if (!res.ok) {
    return NextResponse.json({ error: "Kunne ikke sende e-post" }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
