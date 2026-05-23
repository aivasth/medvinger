export type PostBody = string | { h: string }

export interface Post {
  id: string
  title: string
  date: string
  tag: string
  ingress: string
  body: PostBody[]
}

export const POSTS: Post[] = [
  {
    id: "hoytlesning",
    title: "Hvorfor høytlesning bør tilbake i barnehagen",
    date: "12. mars 2026",
    tag: "Fortellinger",
    ingress:
      "Det er en grunn til at unger blir helt stille når noen forteller en god historie. Stemmen tar dem med til et sted skjermene aldri klarer. Her er det jeg har sett som ansatt — og hvorfor jeg tror høytlesning bør være en daglig ting, ikke en spesiell ting.",
    body: [
      "Jeg husker første gang jeg satte meg ned med en bok i en avdeling på 18 unger. Det var rett før lunsj, og jeg hadde egentlig ikke planlagt det. Jeg bare åpnet boka og begynte å lese. Det tok kanskje tre setninger før det ble helt stille i rommet. Ikke fordi noen ba dem være stille, men fordi de hørte etter.",
      "Det er det høytlesning gjør. Den samler en gruppe uten at du må styre den. Stemmen blir et anker, og barna kan slippe seg ned i det.",
      { h: "Hva som skjer i barna" },
      "Når vi leser høyt, må barna lage bildene selv. De får ikke et ferdig bilde servert sånn som på skjerm. Det er denne indre billedlagingen som bygger fantasi, språk og hukommelse — og som gjør at de senere kan fortelle sine egne historier.",
      "Jeg ser også at de som vanligvis er urolige, ofte er de som lytter best. De trenger noen ganger bare et fast punkt å samle seg rundt.",
      { h: "Hvorfor det glipper" },
      "Hverdagen i barnehagen er travel. Det er bleier, måltider, konflikter, planlegging og rapportering. Høytlesning blir lett noe man «får til hvis det er tid». Men det burde være motsatt: det burde være en av de tingene dagen er bygget rundt.",
      "Det trenger ikke være lenge. Ti minutter, hver dag, på samme tidspunkt. Da blir det noe barna venter på.",
      { h: "Hva jeg ville sagt til ledere" },
      "Sett av tid i planen. Gjør det til en del av strukturen, ikke noe ekstra. Og velg bøker som er litt over barnas eget nivå — de tåler mer enn vi tror.",
    ],
  },
  {
    id: "kjede-seg",
    title: "Det jeg ser når barn får lov til å kjede seg",
    date: "3. mars 2026",
    tag: "Om barn",
    ingress:
      "Først blir de litt rastløse. Så begynner det å skje noe. De henter en pinne, en stein, et stykke papir — og plutselig er det en hel verden i hendene deres. Kjedsomhet er ikke et problem, det er starten på noe.",
    body: [
      "Vi voksne har blitt redde for at barn skal kjede seg. Så fort en unge sier «jeg vet ikke hva jeg skal gjøre», så hopper vi inn med et forslag, en aktivitet, en skjerm. Men i de minuttene rett etter at noen sier de kjeder seg, skjer det egentlig noe veldig fint.",
      { h: "Den lille pausen" },
      "Hjernen trenger pauser for å koble ting sammen. Det er der ideer kommer fra. Hvis vi alltid fyller på, så får aldri den indre motoren startet.",
      "Jeg har sett 4-åringer som etter ti minutters «kjedsomhet» bygger en hel by av kongler og pinner. Det hadde aldri skjedd hvis jeg hadde gitt dem et nettbrett.",
      { h: "Det er ikke det samme som å være alene" },
      "Barn skal ikke være alene med kjedsomheten sin i timevis. Men de skal få lov til å sitte med den noen minutter, mens en voksen er i nærheten og ikke redder dem.",
      "Det er forskjell på å være tilgjengelig og å være redningsmann.",
      { h: "Hva jeg gjør selv" },
      "Når et barn sier de kjeder seg, prøver jeg å bare svare «hmm, ja». Ikke noe forslag, ikke noe løsning. Bare et lite signal om at det er greit. Som regel finner de noe på egenhånd i løpet av et minutt eller to.",
    ],
  },
  {
    id: "tre-eventyr",
    title: "Tre eventyr som alltid funker for 4-åringer",
    date: "21. februar 2026",
    tag: "Fortellinger",
    ingress:
      "Etter et år med fortellerstunder har jeg merket meg tre historier jeg alltid kan gå tilbake til. De er korte, har et tydelig bilde, og de gir ungene noe å gjøre etterpå.",
    body: [
      "Det finnes hundrevis av eventyr. Men når jeg står foran en gruppe 4-åringer en mandag morgen, så er det tre jeg vet jeg kan gripe til. De funker hver gang.",
      { h: "1. Bukkene Bruse" },
      "Den er kort, har en tydelig rytme, og trollet under brua gir akkurat passe grøss. Barna husker «klipp-klapp, klipp-klapp» lenge etterpå, og leker det selv i garderoben.",
      "Den lar seg også enkelt bygge videre på: vi kan tegne brua, lage trollet i leire, eller spille den ut sammen.",
      { h: "2. Skinnvotten" },
      "En vott i snøen. Først kommer en mus, så en hare, så en rev. Mer og mer dyr som klemmer seg inn. Det er enkelt å forstå, og barna venter spent på neste dyr.",
      "Den er fin å bruke for å snakke om plass, deling og det å slippe noen inn — uten at det blir en moralsk preken.",
      { h: "3. Den lille røde høna" },
      "Høna som spør «hvem vil hjelpe meg?» og får nei, nei, nei — helt til det er brød på bordet. Den er kort, har et klart poeng, og barna fniser hver gang dyrene sier nei.",
      "Den åpner også fine samtaler etterpå: hva betyr det å hjelpe? Hva skjer hvis ingen gjør det?",
      { h: "Det som er felles" },
      "Alle tre har tydelige bilder, kort lengde, og noe barna kan ta med seg ut i leken etterpå. Det er det jeg ser etter når jeg velger en historie.",
    ],
  },
]

export const TABS = ["Alle", "Om barn", "Fortellinger", "Skjerm og lek", "Fra hverdagen"]

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.id === slug)
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const idx = POSTS.findIndex((p) => p.id === slug)
  return {
    prev: idx > 0 ? POSTS[idx - 1] : null,
    next: idx >= 0 && idx < POSTS.length - 1 ? POSTS[idx + 1] : null,
  }
}
