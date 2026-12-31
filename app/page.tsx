import type { Metadata } from "next";
import { socialMetadata } from "./lib/social-metadata";
import Link from "next/link";
import Image from "next/image";
import { posts } from "./blog/posts";
import "./editorial.css";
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
      <section className="skyline editorial-hero">
        <Skyline />
        <div className="estate-wrap">
          <p className="kicker">Toronto &amp; Greater Toronto Area</p>
          <h1>Make your next<br />move <em>in the GTA.</em></h1>
          <p className="invitation">
            Rent, buy or sell with personal guidance across Toronto and the Greater Toronto Area. Send a listing, compare homes or plan your next move.
          </p>
          <div className="hero-actions">
            <Link className="editorial-button cream-button" href="#rental-inquiry">Find a rental <span aria-hidden="true">→</span></Link>
            <Link className="editorial-text light-text" href="#areas">Explore neighbourhoods <span aria-hidden="true">↓</span></Link>
          </div>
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
      <section className="living-story estate-wrap">
        <figure className="living-photo">
          <div><Image src="/gta-editorial-interior.webp" alt="Illustrative warm modern living room with a Toronto skyline view" fill sizes="(min-width: 900px) 54vw, 92vw" /></div>
          <figcaption>Illustrative interior · Visual inspiration for your search</figcaption>
        </figure>
        <div className="living-copy">
          <p className="kicker">A personal approach</p>
          <h2>Make room for<br /><em>the life you want.</em></h2>
          <p className="living-lead">A good home fits your everyday life. Let’s compare the location, space, parking and total monthly cost before you decide.</p>
          <div className="story-links">
            <Link href="/gta-rental-cost-calculator"><span>Compare the full cost of two rentals</span><span aria-hidden="true">→</span></Link>
            <Link href="/rent-vs-buy-calculator"><span>Work out whether to rent or buy</span><span aria-hidden="true">→</span></Link>
            <Link href="#rental-inquiry"><span>Share what you’re looking for</span><span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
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

      <section className="estate-wrap home-journal">
        <div className="journal-head">
          <div><p className="kicker">The Key to GTA journal</p><h2>Plan your <em>next move.</em></h2></div>
          <Link className="editorial-text" href="/blog">Read all articles <span aria-hidden="true">→</span></Link>
        </div>
        <div className="journal-grid">
          {posts.filter((post, index) => index === 0 || post.category !== "Renting").slice(0, 3).map(post => (
            <Link key={post.slug} className="journal-card" href={"/blog/" + post.slug}>
              <div className="journal-image"><Image src={post.image} alt="" fill sizes="(min-width: 900px) 31vw, (min-width: 640px) 46vw, 90vw" /></div>
              <p className="journal-category">{post.category} · {post.displayDate}</p>
              <h3>{post.title}</h3>
              <span className="editorial-text">Read the guide <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <ServicesSection />

      <LazyRentalReadinessSection />

      <FAQSection />

      <ContactSection />

      <FooterSection variant="light" />
    </main>
  );
}
