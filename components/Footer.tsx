import Link from "next/link"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <Link href="/" className="footer-logo">
          medvinger
        </Link>
        <div>
          <a className="footer-email" href="mailto:aiva@medvinger.no">
            aiva@medvinger.no
          </a>
        </div>
        <div className="footer-links">
          <Link href="/">Forside</Link>
          <Link href="/tanker">Mine tanker</Link>
          <Link href="/om">Om meg</Link>
        </div>
        <div className="footer-copy">© 2026 medvinger</div>
      </div>
    </footer>
  )
}
