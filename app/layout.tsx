import type { Metadata } from "next"
import { Libre_Baskerville } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "medvinger — fortellerstund for barnehager og skoler",
  description:
    "Vi kommer til barnehager og skoler med skjermfri lek, fortelling og teater. Drevet av Aiva.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
