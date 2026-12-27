import "./visual.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Signature } from "../components/SiteHeader";
import Image from "next/image";
import FooterSection from "../components/FooterSection";
import { socialMetadata } from "../lib/social-metadata";
import RentalCostCalculator from "./RentalCostCalculator";

const site = "https://www.keytogta.ca";
const url = site + "/gta-rental-cost-calculator";
const title = "Toronto Rent Calculator: Compare Costs or Stay | Key to GTA";
const description = "Compare two Toronto or GTA rentals with parking, utilities and moving costs. See what’s missing from the rent and when moving could pay off. No email required.";
const link = "font-semibold text-[#215E56] underline underline-offset-4";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  ...socialMetadata({ title, description, url }),
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Key to GTA", item: site + "/" },
    { "@type": "ListItem", position: 2, name: "Rental Guides", item: site + "/rental-guides" },
    { "@type": "ListItem", position: 3, name: "Rental Cost Calculator", item: url },
  ],
};

const exampleRows = [
  ["Advertised monthly rent", "$2,300", "$2,425"],
  ["Monthly parking", "$155", "Included"],
  ["Utilities and internet", "$80", "$55"],
  ["Estimated monthly total", "$2,535", "$2,480"],
  ["One-time setup and moving", "$600", "$800"],
  ["First 12 months", "$31,020", "$30,560"],
  ["Gross annual income at 35% (monthly costs only)", "$86,914", "$85,029"],
];

export default function RentalCostPage() {
  return (
    <main className="rental-tool min-h-screen bg-[#F7F7F2] text-[#17313A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <header className="border-b border-[#E8E4DD] bg-white px-5 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <Signature />
          <Link href="/rental-guides" className={`${link} inline-flex min-h-11 items-center text-sm`}>All rental guides</Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-3 pb-16 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 px-1 py-4 text-sm">
          <Link href="/" className={link}>Home</Link><span aria-hidden="true">/</span>
          <Link href="/rental-guides" className={link}>Rental Guides</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Rent calculator</span>
        </nav>
        <section className="rent-cover relative isolate mb-4 overflow-hidden rounded-[1.7rem] bg-[#123B40] text-white">
          <Image src="/hero-toronto-aerial.jpg" alt="" fill sizes="(min-width:1024px) 980px, 100vw" className="object-cover object-center" priority />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#102D35]/98 via-[#133C40]/85 to-[#14343B]/65 sm:to-[#14343B]/25" />
          <div className="relative max-w-2xl px-5 py-6 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9EBD9]">Toronto &amp; GTA · Renter tools</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Toronto rent <span>calculator</span></h1>
            <p className="mt-3 max-w-lg text-base leading-6 sm:text-lg">What’s the real monthly cost? Check one home, compare two, or see when moving could pay off.</p>
            <p className="mt-4 text-sm font-semibold">Behzad Fard · Real Estate Agent<br />Property.ca Inc., Brokerage</p>
          </div>
        </section>

        <RentalCostCalculator />
        <nav className="district-foot">
          <Link href="/blog/toronto-condo-parking-rent">See when parking changes the answer →</Link>
          <Link href="/rent-vs-buy-calculator">Rent vs buy calculator →</Link>
        </nav>

        <article className="mt-12 max-w-4xl space-y-10 leading-7">
          <section aria-labelledby="cost-example">
            <h2 id="cost-example" className="text-2xl font-bold tracking-tight md:text-3xl">Can a $2,425 rental cost less than a $2,300 one?</h2>
            <p className="mt-3">In this example, included parking helps Rental B cost $55 less per month. Even after $200 more in moving costs, B costs $460 less in the first year.</p>
            <details className="mt-4 rounded-2xl border border-[#CEDBD5] bg-white px-4">
              <summary className="cursor-pointer py-4 font-bold text-[#215E56]">See the 12-month rent comparison</summary>
            <table className="mt-5 w-full table-fixed border-collapse rounded-xl bg-white text-left text-sm sm:text-base">
              <caption className="sr-only">Example costs for two rentals, in Canadian dollars</caption>
              <thead>
                <tr className="border-b border-[#CEDBD5] bg-[#E9F1ED]"><th scope="col" className="w-1/2 p-2 sm:p-3">Cost</th><th scope="col" className="p-2 sm:p-3">Rental A</th><th scope="col" className="p-2 sm:p-3">Rental B</th></tr>
              </thead>
              <tbody>
                {exampleRows.map(([label, a, b]) => (
                  <tr key={label} className="border-b border-[#CEDBD5] last:border-0">
                    <th scope="row" className="p-2 font-semibold sm:p-3">{label}</th><td className="p-2 sm:p-3">{a}</td><td className="p-2 sm:p-3">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="my-4 text-sm">The income figures are budgeting examples, not approval requirements. Moving costs are excluded from the income calculation. Sample costs only, not current market rents. Insurance and other fees are excluded. With the same rent but parking included, A would cost $1,400 less than B over a year.</p>
            </details>
          </section>
          <section aria-labelledby="cost-checks">
            <h2 id="cost-checks" className="mb-3 text-2xl font-bold tracking-tight">Before you decide</h2>
            <details className="border-b border-[#CEDBD5] pb-2">
              <summary className="cursor-pointer py-3 font-bold">Which utilities are included in rent in Toronto?</summary>
              <p>It depends on the lease. Ask about hydro (electricity), heat, water and internet separately. If heat and water are covered, enter only the bills you would pay. Parking may be separate, too.</p>
              <p className="my-2">Check sections 5 and 6 in the <a className={link} href="https://www.ontario.ca/page/guide-ontarios-standard-lease">Ontario government’s standard lease guide</a>.</p>
            </details>
            <details className="border-b border-[#CEDBD5] pb-2">
              <summary className="cursor-pointer py-3 font-bold">Should I move or stay if rent is lower elsewhere?</summary>
              <p>At $55 less per month, you save $660 over a year. An $800 move would still leave you $140 behind after 12 months. Check your lease dates and any overlap separately.</p>
            </details>
            <details className="border-b border-[#CEDBD5] pb-2">
              <summary className="cursor-pointer py-3 font-bold">How does the rent comparison calculator work?</summary>
              <p>Each total is monthly rent plus entered recurring bills, multiplied by 12, plus moving and setup costs once. Rates are held flat. A blank is left out, not confirmed free. Avoid counting prepaid rent twice. Plan for refundable deposits separately.</p>
              <p className="my-2">These figures compare housing costs only. They don’t assess your income, suggest an offer or predict a landlord’s decision. See the <Link className={link} href="/renting-condo-toronto-before-signing-lease">Toronto condo checklist</Link>.</p>
            </details>
          </section>

          <section className="rounded-2xl border border-[#CEDBD5] bg-white p-5 sm:p-7" aria-labelledby="next-step">
            <h2 id="next-step" className="text-xl font-bold">Narrow your GTA rental search</h2>
            <p className="mt-2">Once you know what a unit would actually cost you, compare areas by commute, unit type and timing.</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <li><Link className={link} href="/toronto-rent-increase-2027">2027 rent increase: stay or move?</Link></li>
              <li><Link className={link} href="/rent/north-york">North York rental guide</Link></li>
              <li><Link className={link} href="/rent/toronto">Toronto rental guide</Link></li>
              <li><Link className={link} href="/rent/vaughan">Vaughan rental guide</Link></li>
              <li><Link className={link} href="/rent/markham">Markham rental guide</Link></li>
              <li><Link className={link} href="/rental-documents/checklist-ontario">Rental documents checklist</Link></li>
            </ul>

          </section>
        </article>
      </div>
      <FooterSection variant="light" />
    </main>
  );
}
