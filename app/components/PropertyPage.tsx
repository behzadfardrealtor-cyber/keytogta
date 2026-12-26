import Image from "next/image";
import Link from "next/link";
import SiteHeader, { Agent } from "./SiteHeader";
import FooterSection from "./FooterSection";
import PropertyInquiry from "./PropertyInquiry";
import CostComparison from "./CostComparison";
import { socialMetadata } from "../lib/social-metadata";

type Mode = "buy" | "sell";

const pages = {
  buy: {
    title: "Buy a Condo or House in Toronto & the GTA | Key to GTA",
    description:
      "Compare monthly ownership costs, plan a first purchase and request a shortlist of Toronto and GTA homes for sale with Behzad Fard.",
    heading: "Buy a home in Toronto & the GTA",
    summary:
      "Looking for a condo or a house? Send me a listing or an area and a budget. I’ll help you compare the costs, check availability and plan viewings.",
    action: "Start my search",
    tool: "Compare monthly costs",
    image: "/hero-toronto-aerial.jpg",
    alt: "Aerial view of Toronto at sunset",
    steps: [
      [
        "Set a monthly ceiling",
        "Ask your lender for a payment estimate. Add property tax, insurance, utilities and any condo fees. Keep a separate amount for closing costs.",
      ],
      [
        "Compare homes for sale",
        "For a North York condo, compare the layout, parking, locker and what the fees cover. For a house in Markham or Vaughan, check the roof, mechanical systems and work that may need permits.",
      ],
      [
        "Prepare for an offer",
        "We’ll discuss comparable sales, timing and conditions. Ask your lawyer about title and, for a condo, the status certificate. Confirm financing with your lender before making commitments.",
      ],
    ],
    faq: [
      [
        "Can I send you a listing I already found?",
        "Yes. Paste the public link under preferences or email it to me. I’ll check the current status and discuss available viewing times.",
      ],
      [
        "What should I budget for as a first-time buyer?",
        "Plan for your down payment, legal fees, possible inspection, land transfer taxes and moving costs. A Toronto purchase may involve both municipal and provincial land transfer taxes. Ask your lawyer which rebates apply.",
      ],
      [
        "Can we compare more than one area?",
        "Yes. Tell me which commute or feature matters most. We can compare Toronto, North York, Scarborough, Vaughan, Richmond Hill and Markham using the same criteria.",
      ],
    ],
  },
  sell: {
    title: "Sell a Home in Toronto & the GTA | Home Evaluation | Key to GTA",
    description:
      "Request a personal home evaluation for a Toronto or GTA condo or house. Compare recent sales, plan listing preparation and estimate net sale proceeds.",
    heading: "What could your GTA home sell for?",
    summary:
      "I’ll compare your condo or house with recent nearby sales, explain the differences and help you plan what to do before listing.",
    action: "Ask for an evaluation",
    tool: "Estimate net proceeds",
    image: "/markham.jpg",
    alt: "Tree-lined street in Markham",
    steps: [
      [
        "Choose useful comparisons",
        "For a condo, start with recent sales in the same building and check size, exposure, floor, parking and fees. For a house, compare lot, layout, condition and location.",
      ],
      [
        "Decide what to prepare",
        "We’ll walk through the property and separate repairs worth discussing from optional upgrades. Then we can plan photography, showing times and a target listing date.",
      ],
      [
        "Compare the whole offer",
        "Line up the proposed closing dates, conditions, deposit and expected proceeds. Ask your lender for a payout quote and your lawyer about adjustments before deciding.",
      ],
    ],
    faq: [
      [
        "Will I see an instant price online?",
        "I prepare a personal market estimate after confirming the property details. It’s a starting point for a pricing discussion, not a formal appraisal or a guaranteed sale price.",
      ],
      [
        "Do I need to give my exact address now?",
        "No. A neighbourhood or intersection is enough to start. I’ll ask for the property and unit details directly before selecting comparable sales.",
      ],
      [
        "What if I’m buying and selling at the same time?",
        "We can map both closing dates and discuss which terms matter most. Ask your lender about financing if the closing dates overlap.",
      ],
    ],
  },
};
export function propertyMetadata(mode: Mode) {
  const { title, description } = pages[mode];
  const url = "https://www.keytogta.ca/" + mode;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...socialMetadata({ title, description, url }),
  };
}

export default function PropertyPage({ mode }: { mode: Mode }) {
  const buy = mode === "buy",
    page = pages[mode];
  const url = "https://www.keytogta.ca/" + mode;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    url,
    description: page.description,
    serviceType: buy
      ? "Residential buyer services"
      : "Residential seller services",
    provider: {
      "@id": "https://www.keytogta.ca/#realestateagent",
      "@type": "RealEstateAgent",
      name: "Behzad Fard",
      worksFor: {
        "@type": "Organization",
        name: "Property.ca Inc., Brokerage",
      },
    },
    areaServed: "Greater Toronto Area",
  };
  return (
    <div className="bg-[#F7F7F2] text-[#17313A]">
      <SiteHeader active={mode} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-8 md:py-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <div className="grid items-start gap-7 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div>
            <div className="property-cover relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-[#17313A] p-6 text-white md:min-h-[25rem] md:p-9">
              <Image
                src={page.image}
                alt={page.alt}
                fill
                preload
                sizes="(min-width:1024px) 52vw, 100vw"
                className="absolute inset-0 -z-20 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#091f1b] via-[#091f1b]/75 to-transparent" />
              <p className="text-xs font-bold uppercase tracking-[.22em]">
                {buy ? "For buyers" : "For sellers"}
              </p>
              <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.04] tracking-[-.04em] md:text-6xl">
                {page.heading}
              </h1>
              <p className="mt-4 max-w-lg leading-6">{page.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 py-4 font-bold text-[#215E56]">
              <a
                href="#request"
                className="rounded-lg bg-[#215E56] px-4 py-3 text-white lg:hidden"
              >
                {page.action}
              </a>
              <a
                href="#compare"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {page.tool} ↓
              </a>
            </div>
            <Agent />
          </div>
          <PropertyInquiry mode={mode} />
        </div>
        <section className="py-12 md:py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            {buy ? "From first search to offer" : "From pricing to closing"}
          </h2>
          <div className="mt-6 grid gap-7 md:grid-cols-3">
            {page.steps.map(([label, copy], i) => (
              <div key={label} className="step-line border-t border-[#9bb6ac] pt-4">
                <h3 className="text-xl font-bold">
                  <span className="mr-2 text-[#21655F]">0{i + 1}</span>
                  {label}
                </h3>
                <p className="mt-3 leading-7 text-[#405761]">{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="grid items-start gap-9 lg:grid-cols-[1.35fr_1fr]">
          <div className="min-w-0">
            <CostComparison buy={buy} />
            <Link className="mt-5 block font-semibold underline" href={buy ? "/rent-vs-buy-calculator" : "/blog/selling-toronto-condo-net-proceeds"}>
              {buy ? "Compare buying with renting over time" : "See a worked example of net sale proceeds"} →
            </Link>
          </div>
          <section className="py-3">
            <h2 className="mb-5 text-3xl font-bold tracking-tight">
              {buy ? "Buying a home" : "Selling a home"} in the GTA
            </h2>
            {page.faq.map(([label, copy]) => (
              <details key={label} className="border-t border-[#CBDAD3] py-5">
                <summary className="cursor-pointer font-bold">{label}</summary>
                <p className="mt-3 leading-7">{copy}</p>
              </details>
            ))}
            <p className="mt-5 text-sm leading-6">
              Before we work together, we’ll discuss representation, fees and
              the{" "}
              <a className="underline" href="https://infoguide.reco.on.ca/">
                RECO Information Guide
              </a>
              .
            </p>
            <div className="mt-5 grid gap-3 text-sm font-semibold text-[#215E56] underline underline-offset-4">
              <a
                href={`https://www.canada.ca/en/financial-consumer-agency/services/${buy ? "buying" : "selling"}-home.html`}
              >
                Government of Canada · {buy ? "Buying" : "Selling"} a home
              </a>
              {buy && (
                <a href="https://www.toronto.ca/services-payments/property-taxes-utilities/land-transfer-2/mllt-calculator/">
                  Toronto land transfer tax calculator
                </a>
              )}
              <Link href={buy ? "/sell" : "/buy"}>
                {buy
                  ? "Selling first? Request a home evaluation"
                  : "Also buying? Plan your next home search"}{" "}
                →
              </Link>
            </div>
            <a
              href="#request"
              className="mt-7 inline-block rounded-lg bg-[#215E56] px-6 py-4 font-bold text-white"
            >
              {page.action} ↑
            </a>
          </section>
        </div>
      </main>
      <FooterSection variant="light" />
    </div>
  );
}
