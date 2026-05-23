import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"

export default function Hero() {
  return (
    <section className="hero">
      <div className="shell">
        <div className="hero-grid">
          <Reveal>
            <p className="section-eyebrow">Skjermfri lek · fortelling · teater</p>
            <h1 className="hero-title">
              Hverdagen er for hektisk.{" "}
              <em>Vi vil gjøre det enklere for ansatte og foresatte.</em>
            </h1>
            <div className="hero-body">
              <p>
                Vi kommer til barnehager og skoler med skjermfri lek, fortelling og teater — for å
                styrke barnas nysgjerrige ånd, så de kan stå stødig i sin kreative blomstring.
              </p>
              <p>Fordi valgene vi tar i dag for barna våre, former framtiden deres.</p>
            </div>
            <div className="hero-actions">
              <Link href="/#kontakt" className="btn btn-primary">
                Inviter oss på besøk <span className="btn-arrow" />
              </Link>
              <Link href="/om" className="btn btn-secondary">
                Om meg
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-illustration" delay={120}>
            <Image
              src="/hero-bird-hands.png"
              alt="Akvarell: en fugl flyr over et par åpne hender, omgitt av blader."
              width={560}
              height={520}
              priority
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
