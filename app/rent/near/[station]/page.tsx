import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader, { Agent } from "../../../components/SiteHeader";
import FooterSection from "../../../components/FooterSection";
import { socialMetadata } from "../../../lib/social-metadata";

const places = {
  vmc: {
    name: "Vaughan Metropolitan Centre",
    area: "vaughan",
    parent: "Vaughan",
    title: "VMC Condos for Rent | Vaughan Metropolitan Centre Guide",
    intro:
      "At Highway 7 and Jane, start with the route from your lobby to the Line 1 entrance. Two towers with similar map distances can have very different street crossings.",
    transit: [["Vaughan Metropolitan Centre", "vaughan-metropolitan-centre"]],
    tips: [
      [
        "Commuting downtown",
        "Walk the route from the building entrance to the station at your usual departure time. If a bus is part of your trip, check where you transfer and how long the connection takes.",
      ],
      [
        "Keeping a car",
        "Ask whether a parking spot belongs to the unit and whether a second space can be leased. Check garage height and the exit route to Highway 7 during your commute.",
      ],
      [
        "Touring a newer tower",
        "Confirm elevator booking rules, move-in access and which amenities are open. Visit the unit with the windows closed and listen for construction and road noise.",
      ],
    ],
    example:
      "I’m looking for a one-bedroom near VMC with parking. Can you compare the walk to Line 1 and the total rent including parking?",
  },
  willowdale: {
    name: "Willowdale",
    area: "north-york",
    parent: "North York",
    title: "Willowdale Condos for Rent | Yonge & Sheppard to North York Centre",
    intro:
      "Compare two parts of the Yonge corridor. Sheppard–Yonge connects Lines 1 and 4. North York Centre puts you farther north on Line 1, close to Mel Lastman Square.",
    transit: [
      ["North York Centre", "north-york-centre"],
      ["Sheppard–Yonge", "sheppard-yonge"],
    ],
    tips: [
      [
        "Choosing a station",
        "If you travel east along Sheppard, test the transfer from Line 1. If your commute runs along Yonge, compare how long you spend getting to the platform from each building.",
      ],
      [
        "Comparing layouts",
        "Walk through the den with your desk measurements. Check daylight and whether a door separates it from the main room. Compare usable space before paying extra for a den.",
      ],
      [
        "Comparing buildings",
        "Ask what the rent covers, especially heat, hydro and parking. Check whether the entrance you plan to use is open late and how deliveries reach the unit.",
      ],
    ],
    example:
      "I need room for a home office. Can you compare a one-plus-den near Sheppard–Yonge with a larger one-bedroom near North York Centre?",
  },
  "bayview-village": {
    name: "Bayview Village",
    area: "north-york",
    parent: "North York",
    title: "Bayview Village Condos for Rent | Bayview Station Guide",
    intro:
      "If your search starts near Bayview and Sheppard, compare the walk to Bayview Station on Line 4 with the everyday route to groceries and your building’s parking entrance.",
    transit: [
      ["Bayview", "bayview"],
      ["Sheppard–Yonge", "sheppard-yonge"],
    ],
    tips: [
      [
        "Heading downtown",
        "For a subway trip south on Line 1, allow time for the change at Sheppard–Yonge. Compare the whole trip with a unit directly on Yonge.",
      ],
      [
        "Testing daily errands",
        "Walk from the actual lobby to the shops you use. Try it without cutting through a shopping centre so you know your route outside opening hours.",
      ],
      [
        "Checking total rent",
        "Ask about the parking space, locker, utilities and in-suite appliances. If a dishwasher matters, confirm it is in the unit and included in the lease.",
      ],
    ],
    example:
      "I’m looking near Bayview Station. Could you check for a dishwasher and compare the monthly cost with and without a parking space?",
  },
};
type Props = { params: Promise<{ station: string }> };
function find(key: string) {
  if (!Object.hasOwn(places, key)) notFound();
  return places[key as keyof typeof places];
}
export function generateStaticParams() {
  return Object.keys(places).map((station) => ({ station }));
}
export async function generateMetadata({ params }: Props) {
  const { station } = await params;
  const { title, intro: description } = find(station);
  const url = "https://www.keytogta.ca/rent/near/" + station;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...socialMetadata({ title, description, url }),
  };
}
export default async function Guide({ params }: Props) {
  const { station } = await params;
  const place = find(station);
  const url = `/?area=${place.area}&near=${station}#rental-inquiry`;
  return (
    <div className="bg-[#F7F7F2] text-[#17313A]">
      <SiteHeader active="rent" />
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 md:py-16">
        <nav className="mb-6 flex gap-3 text-sm text-[#215e56]">
          <Link className="underline" href="/rental-guides">
            Rental guides
          </Link>{" "}
          /{" "}
          <Link className="underline" href={"/rent/" + place.area}>
            {place.parent} rentals
          </Link>
        </nav>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          {place.name} condos for rent
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">{place.intro}</p>
        <div className="my-6 flex flex-wrap items-center gap-5">
          <Link
            className="rounded-xl bg-[#215e56] px-5 py-4 font-bold text-white"
            href={url}
          >
            Request available condos →
          </Link>
          <Link
            className="font-semibold underline"
            href="/gta-rental-cost-calculator"
          >
            Compare two rents
          </Link>
        </div>
        <Agent />
        <p className="mt-3 text-sm">
          This is a search guide. I’ll confirm current availability when you
          inquire.
        </p>
        <section className="my-10 grid gap-6 border-y border-[#bdcec7] py-8 md:grid-cols-3">
          {place.tips.map(([title, text]) => (
            <div key={title}>
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-7">{text}</p>
            </div>
          ))}
        </section>
        <div className="rounded-2xl bg-[#dfede7] p-6 md:p-9">
          <h2 className="text-xl font-bold">
            What to ask when you send a listing
          </h2>
          <blockquote className="my-4 max-w-2xl text-lg">
            “{place.example}”
          </blockquote>
          <Link href={url} className="font-bold underline">
            Ask Behzad about a condo →
          </Link>
        </div>
        <p className="mt-7 font-semibold">TTC station maps and entrances</p>
        {place.transit.map(([name, id]) => (
          <a
            key={id}
            className="mr-6 inline-block py-3 underline"
            href={`https://www.ttc.ca/subway-stations/${id}-station`}
          >
            {name}
          </a>
        ))}
      </main>
      <FooterSection variant="light" />
    </div>
  );
}
