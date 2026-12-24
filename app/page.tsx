import type { Metadata } from "next";
import { socialMetadata } from "./lib/social-metadata";
import Link from "next/link";
import AreaGuidesSection from "./components/AreaGuidesSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import FooterSection from "./components/FooterSection";
import Image from "next/image";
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
const jsonLd = {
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

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F7F7F2] text-[#17313A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-[#102a32] text-white">
        <Image
          src="/hero-condo.jpg"
          fill
          preload
          sizes="100vw"
          alt=""
          className="absolute inset-0 -z-20 object-cover object-[65%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,31,38,0.96),rgba(9,31,38,.72)_47%,rgba(9,31,38,.14)),linear-gradient(0deg,rgba(9,31,38,.7),transparent)]" />
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#c7ede2]">
            Toronto &amp; Greater Toronto Area
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.6rem] font-bold leading-[1.04] tracking-[-.045em] sm:text-6xl md:text-7xl">
            Rent, buy or sell
            <br />a home in the GTA.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/95 md:text-lg">
            Send me a listing you like, tell me what you need, or ask what
            similar homes have sold for in your neighbourhood.
          </p>
          <div className="mt-7 grid max-w-4xl gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              ["Rent", "#rental-inquiry", "Get a rental shortlist"],
              ["Buy", "/buy", "Find homes in your budget"],
              ["Sell", "/sell", "Request a home evaluation"],
            ].map(([label, href, detail]) => (
              <Link
                key={href}
                href={href}
                className="group grid grid-cols-[4rem_1fr_auto] items-center gap-1 rounded-xl bg-white px-4 py-4 text-[#17313A] hover:bg-[#DCEDE6] focus-visible:outline-white sm:grid-cols-[1fr_auto] sm:p-5"
              >
                <strong className="text-xl tracking-tight sm:text-2xl">
                  {label}
                </strong>
                <span className="text-sm text-[#385853] sm:col-span-2 sm:row-start-2">
                  {detail}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-[#215E56] motion-safe:transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-7">
            <Agent />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-[#17313A]/15 pb-5 text-sm font-semibold text-[#215E56]">
          <Link href="#areas" className="hover:underline">
            Explore rental areas →
          </Link>
          <Link href="/gta-rental-cost-calculator" className="hover:underline">
            Compare two rents with parking &amp; bills →
          </Link>
          <Link
            href="/fa/rental-documents-toronto"
            lang="fa"
            dir="rtl"
            className="hover:underline"
          >
            راهنمای فارسی مدارک اجاره ←
          </Link>
        </div>
        <StationLinks />
      </section>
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

      <AreaGuidesSection />

      <ServicesSection />

      <LazyRentalReadinessSection />

      <FAQSection />

      <ContactSection />

      <FooterSection variant="light" />
    </main>
  );
}
