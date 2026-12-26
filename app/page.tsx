import type { Metadata } from "next";
import { socialMetadata } from "./lib/social-metadata";
import Link from "next/link";
import AreaGuidesSection from "./components/AreaGuidesSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import FooterSection from "./components/FooterSection";
import Skyline from "./components/Skyline";
import { areaLinks } from "./home-page-data";
import ServiceDoors from "./components/ServiceDoors";
import SiteHeader, { Agent } from "./components/SiteHeader";
import StationLinks from "./components/StationLinks";
import RentalInquirySection from "./components/RentalInquirySection";
import {
  LazyRentalReadinessSection,
  LazyReviewsSection,
} from "./components/LazySections";
import ServicesSection from "./components/ServicesSection";

const title = "Toronto & GTA Real Estate | Rent, Buy or Sell | Key to GTA";
const description =
  "Rent or buy a condo or house in Toronto and the GTA, compare monthly costs or request a home evaluation with Behzad Fard, Property.ca Inc., Brokerage.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata({ title, description, url: "https://www.keytogta.ca" }),
  alternates: {
    canonical: "https://www.keytogta.ca",
  },
};

// RealEstateAgent extends LocalBusiness in schema.org's own type hierarchy,
// so one node carries both instead of duplicating the business as two
// separate top-level entities.
const agent = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.keytogta.ca/#realestateagent",
  name: "Behzad Fard",
  url: "https://www.keytogta.ca",
  telephone: "+1-647-708-1144",
  address: {
    "@type": "PostalAddress",
    streetAddress: "31 Disera Drive Suite 250",
    addressLocality: "Thornhill",
    addressRegion: "ON",
    postalCode: "L4J 0A7",
    addressCountry: "CA",
  },
  areaServed: [
    "North York",
    "Vaughan",
    "Richmond Hill",
    "Markham",
    "Scarborough",
    "Toronto",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Property.ca Inc., Brokerage",
  },
};

const jsonLd = [
  agent,
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Key to GTA",
    url: "https://www.keytogta.ca/",
    publisher: { "@id": agent["@id"] },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Toronto and GTA rental area guides",
    itemListElement: areaLinks.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      url: new URL(href, agent.url).href,
    })),
  },
];

export default function Home() {
  return (
    <main className="residences relative min-h-screen overflow-hidden bg-[#F7F7F2] text-[#17313A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <section className="skyline">
        <Skyline />
        <div className="estate-wrap">
          <p className="kicker">Toronto &amp; Greater Toronto Area</p>
          <h1>Rent, buy or sell<br /><em>a home in the GTA.</em></h1>
          <p className="invitation">
            Have a listing in mind? Send me the link. I’ll check availability, arrange a viewing or compare recent sales nearby.
          </p>
          <Agent />
        </div>
      </section>
      <ServiceDoors />
      <nav className="quick-paths estate-wrap" aria-label="Rental resources">
        <Link href="#areas">Explore rental areas ↓</Link>
        <Link href="/gta-rental-cost-calculator">Compare rents with parking &amp; bills →</Link>
        <Link href="/rent-vs-buy-calculator">Rent vs buy calculator →</Link>
        <Link href="/fa/rental-documents-toronto" lang="fa" dir="rtl">راهنمای فارسی مدارک اجاره ←</Link>
      </nav>
      <AreaGuidesSection />
      <div className="estate-wrap"><StationLinks /></div>
      <RentalInquirySection />
      <section className="px-6 pb-12">
        <LazyReviewsSection />
        <p className="mx-auto mt-4 max-w-7xl text-sm">
          Worked with Behzad?{" "}
          <Link
            href="/review"
            className="font-semibold text-[#215E56] underline underline-offset-4"
          >
            Share your experience
          </Link>
        </p>
      </section>

      <section className="estate-wrap pb-16">
        <p className="kicker">Toronto real estate blog</p>
        <h2 className="my-5 text-4xl">Before you make an offer</h2>
        <nav className="district-foot">
          <Link href="/blog/toronto-condo-parking-rent">Is parking included worth it? →</Link>
          <Link href="/blog/toronto-condo-fees">Compare condo fees →</Link>
          <Link href="/blog/selling-toronto-condo-net-proceeds">Estimate sale proceeds →</Link>
        </nav>
      </section>
      <ServicesSection />

      <LazyRentalReadinessSection />

      <FAQSection />

      <ContactSection />

      <FooterSection variant="light" />
    </main>
  );
}
