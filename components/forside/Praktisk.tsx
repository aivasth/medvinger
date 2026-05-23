import Image from "next/image"
import Reveal from "@/components/Reveal"

const items: [string, string][] = [
  ["Aldersgruppe", "3–6 og 6–8 år (vi tilpasser oss gjerne)"],
  ["Varighet", "ca. 45 minutter"],
  ["Antall barn", "opptil 20 om gangen"],
  ["Hva vi trenger fra dere", "et rom med plass til at ungene kan sitte i ring, og voksne til stede"],
  ["Hva vi tar med", "bok, tegnesaker, alle materialer"],
  ["Pris", "første besøk er kostnadsfritt"],
]

export default function Praktisk() {
  return (
    <section className="praktisk">
      <div className="shell">
        <Reveal className="praktisk-head">
          <p className="section-eyebrow">Det praktiske</p>
          <h2>For barnehager og skoler</h2>
          <p>Det enkle som må på plass før vi kommer.</p>
        </Reveal>
        <div className="praktisk-grid">
          <Reveal>
            <ul className="praktisk-list">
              {items.map(([label, value]) => (
                <li key={label}>
                  <span className="praktisk-label">{label}</span>
                  <span className="praktisk-value">{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="praktisk-illustration" delay={120}>
            <Image
              src="/tree-planting.png"
              alt="Akvarell: hender planter et frø ved siden av et stort tre der signaturfuglen sitter."
              width={560}
              height={460}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
