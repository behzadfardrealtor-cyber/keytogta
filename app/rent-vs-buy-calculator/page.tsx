import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import FooterSection from "../components/FooterSection";
import { socialMetadata } from "../lib/social-metadata";
import Comparison from "./Comparison";

const title = "Rent vs Buy Calculator for Toronto & the GTA | Key to GTA";
const description = "Compare rent, monthly ownership costs and savings after a sale in Toronto. Adjust condo fees, closing costs and years in the home. No sign-up.";
const url = "https://www.keytogta.ca/rent-vs-buy-calculator";
export const metadata = { title, description, alternates:{canonical:url}, ...socialMetadata({title,description,url}) };

export default function Page() {
  return <>
    <SiteHeader />
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      <p className="kicker">Toronto &amp; GTA · Housing costs</p>
      <h1 className="mt-6 text-5xl md:text-7xl">Rent vs buy calculator</h1>
      <p className="mb-8 mt-4 max-w-3xl leading-7">Compare the same home over two, five or ten years. Start with the monthly rent and a realistic purchase price. This model covers down payments of 20% or more. All amounts are editable examples.</p>
      <Comparison />
      <section className="my-10 max-w-3xl space-y-4 leading-7">
        <h2 className="text-3xl">What would change your decision?</h2>
        <p>Try a flat resale price first. Then shorten your stay by two years. Selling costs can outweigh the principal you pay down in the early years. Enter a quote for closing costs, including applicable municipal and provincial land transfer taxes after any rebates.</p>
        <p>The model assumes monthly payments at a fixed Canadian nominal rate compounded twice a year, unchanged through renewal. Taxes, fees and upkeep stay flat. Rent and home value change annually. The renter invests the down payment and purchase costs upfront. Each side invests its monthly cash advantage at month end.</p>
        <p>Use actual quotes. Check what condo fees include before adding utilities. Mortgage insurance, penalties, unexpected repairs, investment fees and taxes on sale are excluded. The result is a scenario, not a forecast or financing approval.</p>
        <p>Check the Financial Consumer Agency of Canada’s guidance on <a className="underline" href="https://www.canada.ca/en/financial-consumer-agency/services/buying-home.html">home buying costs</a> and <a className="underline" href="https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-terms-amortization.html">mortgage terms</a>.</p>
        <p><Link href="/buy#request" className="font-bold underline">Ask Behzad to compare homes for sale</Link> · <Link href="/gta-rental-cost-calculator" className="underline">Compare two rentals</Link> · <Link href="/blog/toronto-condo-fees" className="underline">Check condo fees</Link></p>
      </section>
    </main>
    <FooterSection variant="light" />
  </>;
}
