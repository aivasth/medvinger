"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="shell">
        <Link href="/" className="logo" aria-label="medvinger — til forsiden">
          <span className="dot" aria-hidden="true" />
          medvinger
        </Link>
        <nav className="nav" aria-label="Hovednavigasjon">
          <Link href="/tanker" className={pathname === "/tanker" || pathname.startsWith("/tanker/") ? "active" : ""}>
            Mine tanker
          </Link>
          <Link href="/om" className={pathname === "/om" ? "active" : ""}>
            Om meg
          </Link>
          <Link href="/#kontakt" className="cta">
            Inviter oss
          </Link>
        </nav>
      </div>
    </header>
  )
}
