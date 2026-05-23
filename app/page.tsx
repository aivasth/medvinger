import Hero from "@/components/forside/Hero"
import Service from "@/components/forside/Service"
import OmKort from "@/components/forside/OmKort"
import Praktisk from "@/components/forside/Praktisk"
import Kontakt from "@/components/forside/Kontakt"

export default function Forside() {
  return (
    <main>
      <Hero />
      <Service />
      <OmKort />
      <Praktisk />
      <Kontakt />
    </main>
  )
}
