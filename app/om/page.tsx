import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"

export const metadata: Metadata = {
  title: "Om meg — medvinger",
  description:
    "Aiva er en 21 år gammel student som jobber i barnehage. Hun startet medvinger for å bringe skjermfri lek og fortelling til barnehager og skoler.",
}

export default function OmMeg() {
  return (
    <main>
      <section className="om-hero">
        <div className="shell">
          <div className="om-hero-grid">
            <Reveal className="om-hero-illustration">
              <div className="portrait-frame">
                <div className="portrait-arch">
                  <Image
                    src="/aiva-portrait.jpeg"
                    alt="Portrett av Aiva."
                    width={480}
                    height={600}
                    priority
                  />
                </div>
                <div className="portrait-caption">
                  <span className="portrait-caption-name">Aiva</span>
                  <span className="portrait-caption-role">Grunnlegger · forteller</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="section-eyebrow">Om meg</p>
              <h1>Hei! Jeg heter Aiva.</h1>
              <p>
                Jeg er en 21 år gammel student som jobber i barnehage. Gjennom det har jeg sett at barn
                er smartere enn voksne gir dem tillit til. At de blir helt stille når noen forteller en
                god historie, og at de husker det vi gjør og forteller mye lengre enn vi selv tror.
              </p>
              <p>
                Hele oppveksten min har jeg likt å tegne og fortelle, dette startet da jeg gikk i
                barnehagen. På jobb ser jeg hvor mye det betyr for barna at noen tar seg tid til å sette
                seg ned og lage noe med dem. Det er det jeg vil ha mer av.
              </p>
              <p>
                Jeg startet dette fordi jeg har sett hvor mye skjerm har tatt over, også i barnehagealder.
                Barn trenger å utfordre seg selv, gode fortellinger og voksne som er til stede. Det er
                det jeg kommer med.
              </p>
              <p>
                <em>Første besøk er alltid gratis.</em>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="om-cta">
        <div className="shell">
          <Reveal>
            <div className="om-cta-divider" />
            <h2>Vil du ha besøk?</h2>
            <p>Send en melding, så finner vi en dato som passer.</p>
            <Link href="/#kontakt" className="btn btn-primary">
              Inviter oss på besøk <span className="btn-arrow" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
