import StationLinks from "../../components/StationLinks";
import RentalContact from "../../components/RentalContact";
import type { Metadata } from "next";
import Link from "next/link";
import { Signature } from "../../components/SiteHeader";
import { notFound } from "next/navigation";
import FooterSection from "../../components/FooterSection";
import PageViewTracker from "../../components/PageViewTracker";
import AreaInquiryLink from "../../components/AreaInquiryLink";
import { socialMetadata } from "../../lib/social-metadata";

type NeighbourhoodDetail = {
  name: string;
  description: string;
};

type AreaPageData = {
  name: string;
  title: string;
  priceRange: string;
  priceLabel?: string;
  intro: string;
  areas?: string[];
  rentDetail?: string;
  rentSource?: string;
  rentSourceUrl?: string;
  transitSourceUrl?: string;
  neighbourhoods?: NeighbourhoodDetail[];
  gettingAround?: string;
  schoolsNote?: string;
  // Optional per-area overrides for <title>/<meta description>. Falls back to
  // the default `title + priceRange` generation below when unset, so the
  // other four areas are unaffected.
  metaTitle?: string;
  metaDescription?: string;
};

const areaPages: Record<string, AreaPageData> = {
  "north-york": {
    name: "North York",
    title: "North York Condo Rentals",
    metaTitle: "Condos for Rent in North York | Subway & Parking Guide",
    metaDescription: "Compare Willowdale, Bayview Village and Yonge & Sheppard by subway access and budget. Request a North York rental shortlist with parking and utilities checked.",
    priceRange: "$1,950 - $2,150",
    intro:
      "North York is one of the GTA's most active rental markets - strong subway access, a wide mix of condo stock, and everyday shopping and services close by in most pockets.",
    rentDetail:
      "This $1,950 to $2,150 planning range reflects earlier 2026 market snapshots, not a live quote. liv.rent's Ontario Rent Report (January 2026) put the Toronto-wide unfurnished one-bedroom average at $1,993/month, with North York down 3.66% that month, while Zumper's May 2026 data showed a North York-area average of roughly $2,044/month. Check current listings for the unit type and neighbourhood you want.",
    rentSource:
      "Sources: liv.rent Ontario Rent Report (January 2026); Zumper (May 2026). Figures are monthly averages that change regularly - treat as directional, not exact.",
    neighbourhoods: [
      {
        name: "Willowdale",
        description:
          "Modern condos alongside detached homes, right on the subway at Yonge and Finch. A common choice for young professionals and families who want quick subway access without downtown pricing.",
      },
      {
        name: "Bayview Village",
        description:
          "Quieter and more upscale, close to some of the city's top-rated schools and to North York General Hospital. Suits families who want a calmer setting without giving up transit access.",
      },
      {
        name: "Yonge & Sheppard",
        description:
          "The most urban, high-rise stretch of North York, sitting where TTC Line 1 meets Line 4. The pick for renters who want nightlife, restaurants, and the shortest possible subway ride downtown.",
      },
      {
        name: "Newtonbrook",
        description:
          "Straddles Yonge Street between Finch and Steeles, sitting directly on Line 1 with Finch Station at its southern edge. One-bedrooms here typically run $1,600 to $1,900 a month - the more affordable end of North York while still being subway-accessible.",
      },
    ],
    gettingAround:
      "North York is anchored by three subway stations - North York Centre, Sheppard-Yonge, and Finch - all on Line 1. Finch Station also connects to York Region Transit and GO buses, which matters if you work outside downtown Toronto or commute north into York Region.",
    schoolsNote:
      "Earl Haig Secondary School (TDSB), near Yonge and Finch, scored 8.9/10 and ranked #23 of 747 Ontario secondary schools - the top 3% province-wide - in the Fraser Institute's 2025 Report Card (based on 2023-24 EQAO data), making it a genuine draw for renters with older kids considering this part of North York.",
  },
  vaughan: {
    name: "Vaughan",
    title: "Vaughan Condo Rentals",
    metaTitle: "Condos for Rent in Vaughan | VMC, Maple & Woodbridge",
    metaDescription: "Weigh a walk to the VMC subway against driving from Maple or Woodbridge. Compare Vaughan condo rentals and ask which costs are included in the rent.",
    priceRange: "$2,172/month",
    priceLabel: "Q3 2026 leased 1BR condo average",
    intro:
      "Vaughan is one of the few GTA municipalities outside Toronto with direct subway access, alongside newer condo stock, more space, parking options, and easy reach to Highways 400 and 407.",
    rentDetail:
      "In Q3 2026, 603 one-bedroom condo apartments leased in Vaughan through TRREB's MLS system at an average of $2,172 per month. This is a historical average of completed condo leases, not a current asking price or a house-rental estimate. Compare today's available listings for your specific needs.",
    rentSource:
      "Source: TRREB Rental Market Report, Q3 2026, Apartments table (Vaughan, 1BR leased average).",
    rentSourceUrl: "https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf#page=2",
    neighbourhoods: [
      {
        name: "VMC (Vaughan Metropolitan Centre)",
        description:
          "Home to Vaughan Metropolitan Centre Station, the northern terminus of the western branch of TTC Line 1. Condo renters here can use the subway for trips toward York University and downtown Toronto. Compare the walk from each building to the station and check your trip at the time you normally travel.",
      },
      {
        name: "Maple",
        description:
          "An established residential community with its own GO station (Maple GO, Barrie line). Good fit for renters who want a quieter, family-oriented area with a direct GO commute option.",
      },
      {
        name: "Concord",
        description:
          "A mix of industrial/commercial and newer residential development, close to Highways 400 and 407 and closer to the Toronto border than VMC. Good fit for renters prioritizing highway access and proximity to the city line.",
      },
      {
        name: "Woodbridge",
        description:
          "Vaughan's older, more established suburban core, with a historic village centre. More car-dependent and further from subway or GO access. Good fit for renters wanting a quieter, more traditional suburban feel.",
      },
    ],
    gettingAround:
      "Vaughan Metropolitan Centre (VMC) is a TTC subway station on Line 1, not a GO train station. For GO train travel, compare Maple GO and Rutherford GO on the Barrie line. Subway and GO service offer different routes and schedules, so check the full door-to-door trip from a potential rental before choosing an area.",
  },
  "richmond-hill": {
    name: "Richmond Hill",
    title: "Richmond Hill Rentals",
    metaTitle: "Richmond Hill Rentals | Yonge Street, Langstaff & Oak Ridges",
    metaDescription: "Compare rental options near Yonge Street, Langstaff and Oak Ridges. Share your commute, budget and move-in date for a Richmond Hill shortlist.",
    priceRange: "$2,299/month",
    priceLabel: "Q3 2026 leased 1BR condo average",
    intro:
      "Richmond Hill is popular with renters who want quieter communities, parking, and more space, with GO Transit and VIVA bus rapid transit connections into York Region and Toronto.",
    rentDetail:
      "In Q3 2026, 203 one-bedroom condo apartments leased in Richmond Hill through TRREB's MLS system at an average of $2,299 per month. This is a historical average of completed condo leases, not a current asking price or a house-rental estimate. Compare current listings before setting a budget.",
    rentSource:
      "Source: TRREB Rental Market Report, Q3 2026, Apartments table (Richmond Hill, 1BR leased average).",
    rentSourceUrl: "https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf#page=2",
    neighbourhoods: [
      {
        name: "Yonge Street Corridor",
        description:
          "The main VIVA bus rapid transit spine through Richmond Hill, with denser mixed-use development and the closest access to the eventual (2030s) subway extension route. Good fit for renters who want the best current bus rapid transit access.",
      },
      {
        name: "Langstaff",
        description:
          "Centred on the GO station area - Richmond Hill/Langstaff GO on the GO Transit Richmond Hill line - with a mix of low- and high-rise development near Highway 407. Good fit for renters who want a direct GO Train commute option.",
      },
      {
        name: "Bayview Hill",
        description:
          "A quieter, established residential area with larger homes and less focus on transit. Good fit for renters prioritizing a calmer setting over transit access.",
      },
      {
        name: "Oak Ridges",
        description:
          "Richmond Hill's northern, more suburban and semi-rural edge, closer to the Oak Ridges Moraine greenbelt and more car-dependent. Good fit for renters wanting more green space and a quieter, lower-density feel.",
      },
    ],
    gettingAround:
      "Richmond Hill is not currently served by the TTC subway. For the Yonge North Subway Extension, the tunnel launch shaft excavation was completed in July 2026, and assembly of the first tunnel boring machine was underway in October 2026. The extension is under construction, but no subway service to Richmond Hill is available yet; do not plan a current commute around it. Today, compare York Region Transit Viva buses connecting to TTC Line 1 at Finch and GO Transit service from Langstaff or Richmond Hill GO stations.",
    transitSourceUrl: "https://www.metrolinx.com/en/news/first-yonge-north-subway-extension-tunnel-boring-machine-arrives",
  },
  markham: {
    name: "Markham",
    title: "Markham Condo Rentals",
    metaTitle: "Condos for Rent in Markham | Downtown, Unionville & Cornell",
    metaDescription: "Compare Downtown Markham, Unionville and Cornell for your daily commute. Request rentals that match your budget, parking needs and move-in date.",
    priceRange: "$2,281/month",
    priceLabel: "Q3 2026 leased 1BR condo average",
    intro:
      "Markham is one of York Region's most active rental markets, with a wide mix of newer condo stock, strong GO Transit and VIVA bus rapid transit connections, and easy access to Highways 404 and 407.",
    rentDetail:
      "In Q3 2026, 473 one-bedroom condo apartments leased in Markham through TRREB's MLS system at an average of $2,281 per month. This historical leased average differs from asking rents and from earlier 2026 snapshots, and it is not a quote for a specific condo or house. Compare current listings and the terms of each unit.",
    rentSource:
      "Source: TRREB Rental Market Report, Q3 2026, Apartments table (Markham, 1BR leased average).",
    rentSourceUrl: "https://trreb.ca/wp-content/files/market-stats/rental-reports/rental_report_Q3-2026.pdf#page=2",
    neighbourhoods: [
      {
        name: "Downtown Markham",
        description:
          "One of the largest planned mixed-use urban centres of its kind in Canada, with dense, modern condo towers. Served by VIVA bus rapid transit stops at Warden, Enterprise, and Unionville. Good fit for renters who want an urban, walkable, newer-construction feel without being in Toronto proper.",
      },
      {
        name: "Unionville",
        description:
          "A historic Main Street heritage district with a GO Station on the Stouffville line, mixing older character homes with newer condos nearby. Good fit for renters who want small-town charm with a reliable GO commute option.",
      },
      {
        name: "Cornell",
        description:
          "A master-planned \"New Urbanism\" community built starting in 1999, with a walkable street grid and its own transit terminal connecting to YRT/VIVA, close to Highway 407. Good fit for families wanting a self-contained, walkable suburb.",
      },
      {
        name: "Markham Centre",
        description:
          "The broader urban-core area overlapping with Unionville and Downtown Markham's development zone - a similar profile to Downtown Markham, slightly more residential-leaning.",
      },
    ],
    gettingAround:
      "Markham isn't on the subway. It's served by GO Transit's Stouffville line (Unionville and Mount Joy stations, roughly 55-60 minutes to Union Station), York Region Transit's VIVA bus rapid transit (Blue, Purple, Pink, and Green lines running along Yonge Street and Highway 7), and bus connections to TTC Line 1 at Finch Station - there's no direct subway line into Markham. Highways 404 and 407 are the main road links to the rest of the GTA.",
    // TODO: verify current Fraser Institute / TDSB / YRDSB school rankings before
    // publishing - not independently confirmed as of this draft, framed cautiously
    // pending verification.
    schoolsNote:
      "Markham's school zones, including the area around Cornell, have generally performed above the provincial median in third-party rankings such as the Fraser Institute's, though exact current standings should be checked directly.",
  },
  scarborough: {
    name: "Scarborough",
    title: "Scarborough Condo Rental Guide: Neighbourhoods and Dated Prices",
    priceRange: "$1,850 - $1,900 (1BR)",
    intro:
      "Scarborough is one of the GTA's most practical rental markets - established communities, GO Transit and bus rapid transit access, and generally lower rents than central Toronto for renters prioritizing value.",
    rentDetail:
      "A listing snapshot from August 3, 2026 recorded one-bedroom condo asking prices around $1,850 to $1,900 in Scarborough. This is a historical sample of listings, not a current citywide average or a quote for an available unit. Ask for current listings and compare similar properties before setting a budget.",
    rentSource:
      "Historical source: TREB/PropTx MLS via REALM (licensed agent access), Scarborough Condo & Other, 1 Bed, August 3, 2026 (45 listings). Asking prices in that sample are not today's availability or a market average.",
    neighbourhoods: [
      {
        name: "Kennedy",
        description:
          "Anchored by Kennedy Station, the area's real rapid-transit hub - Line 2 subway, GO Transit's Stouffville line, and the Eglinton Crosstown LRT all meet here. Good fit for renters who want the most reliable transit connection into central Toronto.",
      },
      {
        name: "Scarborough Town Centre",
        description:
          "Scarborough's main shopping and civic hub, with dense newer condo development. The Scarborough Busway opened September 30, 2026, improving the bus connection from Kennedy Station; the subway extension remains a longer-term project. Good fit for renters who want an urban, amenity-dense feel and are comfortable with bus-based transit for now.",
      },
      {
        name: "Agincourt",
        description:
          "An established, diverse residential community with its own GO station on the Stouffville line. Good fit for renters who want a quieter, family-oriented area with a direct GO commute option.",
      },
      {
        name: "Guildwood",
        description:
          "A quieter, more residential pocket near the Scarborough Bluffs and Lake Ontario, served by Guildwood GO Station on the Lakeshore East line. Good fit for renters who want green space and lake proximity over urban density.",
      },
    ],
    gettingAround:
      "Scarborough's old rapid-transit line, Line 3 (the Scarborough RT), was permanently shut down in 2023 and has not been replaced by rail yet - don't expect subway access directly at Scarborough Town Centre. Kennedy Station connects to Line 2 (Bloor-Danforth) subway, GO Transit's Stouffville line, and the Eglinton Crosstown LRT. The Scarborough Busway opened on September 30, 2026: its dedicated corridor runs from Kennedy Station to Ellesmere, where buses continue toward Scarborough Centre. TTC reports an approximately 15-minute Kennedy-to-Scarborough Centre trip and an average seven-minute saving. Check current TTC routes for your trip. The Line 2 subway extension remains a longer-term project. Guildwood and Agincourt are served by GO stations on the Lakeshore East and Stouffville lines respectively.",
    metaTitle: "Scarborough Condo Rental Guide & Neighbourhoods | Key to GTA",
    metaDescription:
      "Explore Scarborough rental neighbourhoods, transit and an August 2026 price snapshot. Ask about current listings before deciding on a budget.",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(areaPages).map((area) => ({ area }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await params;
  const page = Object.hasOwn(areaPages, area) ? areaPages[area] : undefined;

  if (!page) {
    return {};
  }

  const title = page.metaTitle ?? page.title + " | Key to GTA";
  const description =
    page.metaDescription ?? page.intro + " " + (page.priceLabel ?? "Dated 2026 planning snapshot") + ": " + page.priceRange + ".";
  const url = "https://www.keytogta.ca/rent/" + area;

  return {
    title,
    description,
    alternates: { canonical: url },
    ...socialMetadata({ title, description, url, area }),
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await params;
  const page = Object.hasOwn(areaPages, area) ? areaPages[area] : undefined;

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#17313A]">
      <PageViewTracker eventName="area_guide_view" params={{ area_name: page.name }} />
      <header className="border-b border-[#E8E4DD] px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Signature />

          <AreaInquiryLink area={area} areaName={page.name} placement="header" />
        </div>
      </header>

      <section className="px-5 py-10 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-[#2F6F6B]">
            <Link href="/rental-guides" className="underline underline-offset-4">GTA Rental Guides</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.name}</span>
          </nav>

          <h1 className="break-words text-4xl font-bold tracking-tight md:text-6xl">
            {page.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#17313A]/72">
            {page.intro}
          </p>

          <section aria-label="Rental help" className="my-7 max-w-3xl border-y border-[#2F6F6B]/25 py-6">
            <h2 className="text-2xl font-bold tracking-tight">Which {page.name} rentals fit your budget?</h2>
            <p className="mb-4 mt-2 leading-7">Tell me your rent limit and move-in date. I’ll look for condos or houses that fit and flag whether parking and utilities are included.</p>
            <AreaInquiryLink area={area} areaName={page.name} placement="hero" />
            <p className="mt-5 text-sm leading-6">Already found a place? Send me the link or address. I’ll check availability and help arrange a viewing.</p>
            <RentalContact areaName={page.name} source={`/rent/${area}`} />
          </section>

          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#17313A]/68">
            Before you apply, see our{" "}
            <Link
              href="/rental-documents/checklist-ontario"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              Ontario rental application checklist
            </Link>{" "}
            for the documents landlords typically expect. Wondering how{" "}
            {page.name} compares to other GTA areas on price?{" "}
            <Link
              href="/cheapest-areas-to-rent-gta"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              See the full affordability comparison
            </Link>
            .
          </p>

          <div className="mt-8 rounded-[2rem] border border-[#E8E4DD] bg-white p-8 shadow-[0_18px_50px_rgba(23,49,58,.06)]">
            <p className="text-sm uppercase tracking-[0.25em] text-[#17313A]/68">
              {page.priceLabel ?? "Dated 2026 planning snapshot"}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-[#2F6F6B]">
              {page.priceRange}
            </h2>
          </div>

          <StationLinks area={area} />
          {page.rentDetail && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold">Understanding the rent figure</h2>
              <p className="mt-3 max-w-3xl leading-7 text-[#17313A]/72">
                {page.rentDetail}
              </p>
              {page.rentSource && (
                <p className="mt-3 max-w-3xl text-xs leading-5 text-[#17313A]/68">
                  {page.rentSource}
                  {page.rentSourceUrl && <> <a href={page.rentSourceUrl} className="font-semibold text-[#2F6F6B] underline underline-offset-2">Read the TRREB report</a>.</>}
                </p>
              )}
            </div>
          )}

          <p className="mt-5 max-w-3xl text-sm leading-6 text-[#17313A]/80">
            Comparing actual listings? <Link href="/gta-rental-cost-calculator" className="font-semibold text-[#215E56] underline underline-offset-4">Add parking, utilities and moving costs before you choose.</Link>
          </p>

          {page.neighbourhoods ? (
            <div className="mt-10">
              <h2 className="text-2xl font-bold">Neighbourhoods to know</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {page.neighbourhoods.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-[#E8E4DD] bg-white p-5 shadow-[0_18px_50px_rgba(23,49,58,.06)]"
                  >
                    <h3 className="font-bold text-[#2F6F6B]">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#17313A]/72">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            page.areas && (
              <div className="mt-8 grid gap-4 md:grid-cols-4">
                {page.areas.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#E8E4DD] bg-white p-5 text-[#17313A]/72 shadow-[0_18px_50px_rgba(23,49,58,.06)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            )
          )}

          {page.gettingAround && (
            <div className="mt-10">
              <h2 className="text-2xl font-bold">Getting around</h2>
              <p className="mt-3 max-w-3xl leading-7 text-[#17313A]/72">
                {page.gettingAround}
              </p>
              {page.transitSourceUrl && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-[#17313A]/80">
                  Construction update: <a href={page.transitSourceUrl} className="underline underline-offset-2">Metrolinx, October 26, 2026</a>.
                </p>
              )}
              {area === "vaughan" && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-[#17313A]/80">
                  Official transit information: <a href="https://www.ttc.ca/subway-stations/Vaughan-Metropolitan-Centre-station" className="underline underline-offset-2">TTC Vaughan Metropolitan Centre</a>, <a href="https://www.gotransit.com/en/find-a-station-or-stop/02157" className="underline underline-offset-2">Maple GO</a>, and <a href="https://www.gotransit.com/en/find-a-station-or-stop/00028" className="underline underline-offset-2">Rutherford GO</a>.
                </p>
              )}
              {area === "scarborough" && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-[#17313A]/80">
                  Transit update: <a href="https://www.ttc.ca/news/2026/September/Scarborough-Busway-now-open-delivering-faster-and-more-reliable-transit-to-Scarborough" className="underline underline-offset-2">TTC Scarborough Busway opening, September 30, 2026</a>.
                </p>
              )}
            </div>
          )}

          {page.schoolsNote && (
            <p className="mt-4 max-w-3xl text-sm leading-6 text-[#17313A]/68">
              {page.schoolsNote}
            </p>
          )}

          <div className="mt-10">
            <AreaInquiryLink area={area} areaName={page.name} placement="article_end" />
            <p className="mt-3 text-sm text-[#17313A]/75">
              No credit score or documents needed for the first request. Prefer a detailed review?{" "}
              <Link href="/#rental-match" className="font-semibold underline underline-offset-2">Use Rental Readiness</Link>.
            </p>
          </div>
        </div>
      </section>

      <FooterSection variant="light" />
    </main>
  );
}
