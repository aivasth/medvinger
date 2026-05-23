import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"

export default function OmKort() {
  return (
    <section className="om-kort">
      <div className="shell">
        <div className="om-kort-grid">
          <Reveal className="om-kort-illustration">
            <Image
              src="/aiva-reading.png"
              alt="Akvarell av Aiva som sitter på gulvet og leser for fire barn, en liten fugl ved siden."
              width={520}
              height={420}
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="section-eyebrow">Bak medvinger</p>
            <h2>Hei! Jeg heter Aiva.</h2>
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
            <Link href="/om" className="om-kort-link">
              Les mer om meg →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
