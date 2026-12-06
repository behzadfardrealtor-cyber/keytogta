import type { Metadata } from "next";
import Link from "next/link";
import FooterSection from "../components/FooterSection";
import { socialMetadata } from "../lib/social-metadata";
import RentalCostCalculator from "./RentalCostCalculator";

const site = "https://www.keytogta.ca";
const url = site + "/gta-rental-cost-calculator";
const title = "Toronto & GTA Rental Cost Calculator | Compare Two Rentals";
const description = "Compare the real cost of two Toronto or GTA condo and house rentals. Add parking, utilities, insurance and moving costs to see the monthly and first-year totals.";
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
];

export default function RentalCostPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#17313A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <header className="border-b border-[#E8E4DD] bg-white px-5 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-lg font-bold">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-[#DCE8E3]">K</span> Key to GTA
          </Link>
          <Link href="/rental-guides" className={`${link} inline-flex min-h-11 items-center text-sm`}>All rental guides</Link>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <section className="py-8 md:py-12">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm">
            <Link href="/" className={link}>Home</Link><span aria-hidden="true">/</span>
            <Link href="/rental-guides" className={link}>Rental Guides</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Cost calculator</span>
          </nav>
          <p className="text-sm font-semibold tracking-wide text-[#215E56]">KEY TO GTA · RENTER TOOLS</p>
          <h1 className="mt-2 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">Toronto &amp; GTA Rental Cost Calculator</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8">A rental with lower advertised rent can cost more once you add parking, utilities and insurance. Compare two condo or house quotes side by side, or work out the total for one rental. No email required.</p>
        </section>

        <RentalCostCalculator />

        <article className="mt-12 max-w-4xl space-y-10 leading-7">
          <section aria-labelledby="cost-example">
            <h2 id="cost-example" className="text-2xl font-bold md:text-3xl">When the lower rent costs more</h2>
            <p className="mt-3">In this illustrative example, Rental A advertises rent that is $125 lower. With parking and utilities added, Rental B costs $55 less per month and $460 less across the first 12 months, even though it costs more to move into. These are example quotes, not current GTA market prices.</p>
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
          </section>

          <section aria-labelledby="cost-checks">
            <h2 id="cost-checks" className="text-2xl font-bold md:text-3xl">What to confirm before you compare</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li><strong>Recurring costs:</strong> Confirm which utilities are included, what parking and storage cost, and what you would pay for insurance or internet. Compare units using the features you would actually pay for.</li>
              <li><strong>First year:</strong> The calculator multiplies the monthly total by 12 and adds the moving and setup costs you enter. It assumes the monthly costs stay the same for all 12 months.</li>
              <li><strong>Move-in cash:</strong> Keep money due before move-in separate. Do not enter prepaid rent as another expense if that same month is already in the 12-month calculation. Refundable deposits should be budgeted separately, too.</li>
              <li><strong>Unknown costs:</strong> Get a written breakdown before deciding. A blank optional field is treated as zero, so it can make a quote look cheaper while a bill is still unknown.</li>
            </ul>
            <p className="mt-4">For questions to ask at a showing, see <a className={link} href="https://www.cmhc-schl.gc.ca/consumers/renting-a-home/i-want-to-rent/visiting-the-rental-property">CMHC’s rental viewing guide</a> and the <Link className={link} href="/renting-condo-toronto-before-signing-lease">Key to GTA condo checklist</Link>.</p>
          </section>

          <section className="rounded-2xl border border-[#CEDBD5] bg-white p-5 sm:p-7" aria-labelledby="next-step">
            <h2 id="next-step" className="text-xl font-bold">Narrow your GTA rental search</h2>
            <p className="mt-2">Once you know what a unit would actually cost you, compare areas by commute, unit type and timing.</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <li><Link className={link} href="/rent/toronto">Toronto rental guide</Link></li>
              <li><Link className={link} href="/rent/vaughan">Vaughan rental guide</Link></li>
              <li><Link className={link} href="/rent/markham">Markham rental guide</Link></li>
              <li><Link className={link} href="/rental-documents/checklist-ontario">Rental documents checklist</Link></li>
            </ul>
            <p className="mt-5 text-sm text-[#17313A]/75">Prepared by <Link className={link} href="/about">Behzad Fard</Link>, Real Estate Agent, brokered by Property.ca Inc., Brokerage.</p>
          </section>
        </article>
      </div>
      <FooterSection variant="light" />
    </main>
  );
}
