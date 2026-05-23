import Image from "next/image"
import Reveal from "@/components/Reveal"

export default function Service() {
  return (
    <section className="service">
      <div className="shell">
        <div className="service-grid">
          <Reveal className="service-illustration">
            <Image
              src="/workshop-scene.png"
              alt="Akvarell sett ovenfra: barnehender tegner i en bok, fargestifter, en fugl på en gren."
              width={580}
              height={420}
            />
          </Reveal>
          <Reveal delay={100} className="service-text">
            <p className="section-eyebrow">Tjenesten</p>
            <h2>En fortellerstund hos dere</h2>
            <p>
              Vi kommer med en historie. Leser den høyt, med stemmer og bevegelser. Etterpå tegner
              ungene sin egen versjon, eller lager noe som hører til.
            </p>
            <p className="service-pull">En time. En historie. Noe ungene tar med seg.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
