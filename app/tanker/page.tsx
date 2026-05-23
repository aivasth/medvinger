import type { Metadata } from "next"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import PostList from "@/components/tanker/PostList"

export const metadata: Metadata = {
  title: "Mine tanker — medvinger",
  description: "Det jeg ser, det jeg tenker på, det jeg vil dele. Skrevet av Aiva.",
}

export default function Tanker() {
  return (
    <main>
      <section className="tanker-hero">
        <div className="shell">
          <Reveal>
            <Image
              className="wreath"
              src="/wreath-narrow.png"
              alt=""
              aria-hidden="true"
              width={560}
              height={160}
            />
            <h1>Mine tanker</h1>
            <p>Det jeg ser, det jeg tenker på, det jeg vil dele. Skrevet av Aiva.</p>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "0 0 40px" }}>
        <div className="shell">
          <PostList />
        </div>
      </section>
    </main>
  )
}
