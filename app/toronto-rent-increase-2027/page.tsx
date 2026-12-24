import SiteHeader from "../components/SiteHeader";
import Link from "next/link";
import FooterSection from "../components/FooterSection";
import { socialMetadata } from "../lib/social-metadata";

const title = "Toronto rent increase in 2027: should you stay or move?";
const description = "Check Ontario’s 1.9% guideline, work out your monthly increase and compare a Toronto move against staying for another year.";
const url = "https://www.keytogta.ca/toronto-rent-increase-2027";
export const metadata = { title, description, alternates: { canonical: url }, ...socialMetadata({ title, description, url, type: "article" }) };

export default function Page() {
  return <div className="min-h-screen bg-[#F7F7F2] text-[#17313A]">
    <SiteHeader />
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <Link className="underline" href="/rental-guides">Rental guides</Link>
      <article className="mt-8 space-y-7 text-lg leading-8">
        <header><p className="text-sm text-[#315953]">Reviewed December 15, 2026 · Behzad Fard</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight">{title}</h1></header>
        <p>If you pay $2,400 a month for a rent-controlled Toronto condo, a full guideline increase taking effect in 2027 adds $45.60 a month. Moving for a lower advertised rent can still cost more over the next year.</p>
        <h2 className="text-2xl font-bold">Check the effective date on your notice</h2>
        <p>For most covered tenancies, Ontario’s guideline is 2.1% for increases effective in 2026 and 1.9% in 2027. Use the date the new rent starts. In most cases, at least 12 months must have passed since the tenancy began or the previous increase, and the landlord must give at least 90 days’ written notice on the proper form.</p>
        <p>Ask when the building was first occupied for residential use. New buildings first occupied after November 15, 2018 are generally exempt from the guideline. Additions and basement units have specific rules. For an exemption or an amount above the guideline, check the <a className="underline" href="https://www.ontario.ca/page/residential-rent-increases">Ontario rent increase rules and LTB contact information</a>.</p>
        <section className="rounded-2xl border border-[#c9d8d1] bg-white p-6"><h2 className="text-2xl font-bold">What would make moving worthwhile?</h2>
        <p className="mt-3">Suppose your new rent would be $2,445.60 for all 12 months, moving costs $900, and parking and utilities cost the same at both homes. Spread $900 over 12 months and moving adds $75 per month. The other rental would need to cost less than <strong>$2,370.60 a month</strong> to save money in year one.</p>
        <Link className="mt-4 inline-block font-semibold underline" href="/gta-rental-cost-calculator">Compare your own rent, parking, utilities and moving costs</Link></section>
        <h2 className="text-2xl font-bold">What are similar condos leasing for?</h2>
        <p>Across all areas in TRREB’s third-quarter 2026 report, one-bedroom condo apartments leased for an average of $2,341 and two-bedrooms for $3,069. These July–September figures describe completed leases. For a decision about your building, compare units with similar layouts, parking and included utilities. <a className="underline" href="https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf">Read the TRREB rental tables</a>.</p>
        <Link className="inline-block font-semibold underline" href="/#rental-inquiry">Ask Behzad about comparable GTA rentals</Link>
      </article>
    </main><FooterSection variant="light" /></div>;
}
