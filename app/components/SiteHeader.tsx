import HeaderCall from "./HeaderCall";
import Link from "next/link";

export function Signature() {
  return (
    <Link href="/" className="signature" dir="ltr" lang="en" aria-label="Key to GTA home">
      <svg width="42" height="46" viewBox="0 0 42 46" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 39V20L21 5l18 15v19M9 39V22l12-10 12 10v17M1 39h40M6 43h30" />
        <circle cx="21" cy="25" r="4.4"/>
        <path d="M21 29.5V39m0-5h4M21 5V1"/>
      </svg>
      <span>Key <i>to</i> GTA</span>
    </Link>
  );
}

export default function SiteHeader({ active }: { active?: "buy" | "sell" | "rent" | "guides" | "about" | "blog" }) {
  return (
    <header className="masthead">
      <div className="estate-wrap">
        <Signature />
        <nav aria-label="Real estate services">
          {[
            ["rent", "/#rental-inquiry", "Rent"],
            ["buy", "/buy", "Buy"],
            ["sell", "/sell", "Sell"],
            ["areas", "/#areas", "Areas"],
            ["guides", "/rental-guides", "Guides"],
            ["blog", "/blog", "Blog"],
            ["about", "/about", "About"],
          ].map(([id, href, label]) => (
            <Link key={id} href={href} aria-current={id === active ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <HeaderCall />
      </div>
    </header>
  );
}

export function Agent() {
  return (
    <div className="agent-credit">
      <Link href="/about">Behzad Fard</Link>
      <span>Real Estate Agent</span>
      <span>Property.ca Inc., Brokerage</span>
    </div>
  );
}
