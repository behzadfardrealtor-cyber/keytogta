import type { Metadata } from "next";
import { socialMetadata } from "./lib/social-metadata";
import Link from "next/link";
import AreaGuidesSection from "./components/AreaGuidesSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import FooterSection from "./components/FooterSection";
import HeroImageSlideshow from "./components/HeroImageSlideshow";
import ImageWithFallback from "./components/ImageWithFallback";
import RentalInquirySection from "./components/RentalInquirySection";
import { LazyRentalReadinessSection, LazyReviewsSection } from "./components/LazySections";
import ServicesSection from "./components/ServicesSection";

const title = "Key to GTA | GTA Rental Shortlist & Rental Readiness Tool";
const description =
  "Find condo and house rentals in Toronto and the GTA with Behzad Fard. Get a tailored rental shortlist and guidance on preparing your application.";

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
  areaServed: ["North York", "Vaughan", "Richmond Hill", "Markham", "Scarborough", "Toronto"],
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
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -inset-10 bg-[url('/hero-skyline-bg.jpg')] bg-cover bg-center opacity-[0.42] grayscale-[20%] md:opacity-[0.46]"
          style={{
            maskImage:
              "radial-gradient(ellipse 145% 115% at 30% 68%, black 0%, black 50%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 145% 115% at 30% 68%, black 0%, black 50%, transparent 92%)",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(160deg,rgba(247,247,242,0.22)_0%,rgba(255,255,255,0.17)_48%,rgba(220,232,227,0.24)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_14%,rgba(47,111,107,0.18),transparent_32%),radial-gradient(circle_at_85%_82%,rgba(47,111,107,0.14),transparent_34%),linear-gradient(90deg,rgba(247,247,242,0.19)_0%,rgba(255,255,255,0.14)_44%,rgba(220,232,227,0.13)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-1/2 bg-gradient-to-t from-[#F7F7F2]/80 via-[#F7F7F2]/42 to-transparent"
      />
      <div className="relative z-10">
      <header className="sticky top-0 z-50 border-b border-[#E8E4DD] bg-white/88 px-6 py-5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F6F6B]/20 bg-[#DCE8E3] text-base font-bold text-[#17313A] shadow-[inset_0_1px_0_rgba(255,255,255,0.80),0_12px_28px_rgba(23,49,58,0.08)]">
              K
            </span>
            <span className="text-base font-semibold tracking-tight text-[#17313A]">
              Key to GTA
            </span>
          </Link>

          <nav className="hidden items-center gap-3 text-xs text-[#17313A]/72 md:flex lg:gap-7 lg:text-sm">
            <a href="#areas" className="hover:text-[#17313A]">Areas</a>
            <a href="#process" className="hover:text-[#17313A]">Process</a>
            <a href="#services" className="hover:text-[#17313A]">Services</a>
            <a href="#rental-match" className="hover:text-[#17313A]">Rental Readiness</a>
            <a href="#faq" className="hover:text-[#17313A]">FAQ</a>
            <a href="#contact" className="hover:text-[#17313A]">Contact</a>
          </nav>

          <a
            href="#rental-inquiry"
            className="rounded-full bg-[#2F6F6B] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_16px_34px_rgba(47,111,107,.20)] transition hover:scale-[1.03] hover:bg-[#17313A] lg:px-6 lg:py-3 lg:text-sm"
          >
            Request Rental Options →
          </a>
        </div>
      </header>

      <section className="relative px-6 pb-8 pt-4 md:pb-8 md:pt-5">
        <div className="absolute left-6 right-6 top-6 h-px bg-gradient-to-r from-transparent via-[#2F6F6B]/22 to-transparent" />
        <div className="absolute left-[-12rem] top-0 h-[35rem] w-[35rem] rounded-full bg-[#E8E4DD]/60 blur-3xl" />
        <div className="absolute right-[-10rem] top-20 h-[30rem] w-[30rem] rounded-full bg-[#DCE8E3]/70 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-[20%] h-[26rem] w-[26rem] rounded-full bg-white/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-start">
          <div className="lg:pt-1">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8E4DD] bg-white/78 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17313A]/76 shadow-sm">
              CURATED GTA RENTALS - LICENSED AGENT
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.05em] md:text-5xl lg:text-5xl xl:text-5xl 2xl:text-6xl">
              Stop scrolling. Get a GTA rental shortlist{" "}
              <span className="text-[#2F6F6B]">
                that actually fits.
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-base leading-6 text-[#17313A]/72 md:text-lg">
              Tell me what you&apos;re looking for. I hand-pick rentals that fit you and send them over, so you don&apos;t have to search the whole market yourself. You pick, I do the legwork.
            </p>

            <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <a
                href="#rental-inquiry"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#2F6F6B] px-8 py-4 text-center text-base font-extrabold text-white shadow-[0_18px_38px_rgba(47,111,107,.24)] ring-1 ring-[#2F6F6B]/20 transition hover:scale-[1.03] hover:bg-[#17313A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F6B] sm:w-auto"
              >
                Request Rental Options →
              </a>

              <a
                href="#areas"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#2F6F6B]/28 px-7 py-4 text-center font-semibold text-[#17313A] transition hover:bg-[#DCE8E3]"
              >
                Explore Areas
              </a>
            </div>
            <p className="mt-3 text-sm text-[#17313A]/85">
              Have a question first? <a href="#contact" className="font-semibold underline underline-offset-2">Contact Behzad directly</a>. Comparing two places? <Link href="/gta-rental-cost-calculator" className="font-semibold text-[#215E56] underline underline-offset-2">Calculate your real rental costs</Link>.
            </p>
            <p className="mt-4 text-sm text-[#17313A]/72">
              راهنمای فارسی:{" "}
              <Link href="/fa/rental-documents-toronto" lang="fa" dir="rtl" className="font-semibold text-[#2F6F6B] underline underline-offset-2">
                مدارک اجاره خانه و کاندو در تورنتو
              </Link>
            </p>

            <div className="mt-5 hidden gap-3 sm:grid sm:grid-cols-3">
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F6F6B]">01</p>
                <h2 className="mt-2 font-bold">Profile Review</h2>
                <p className="text-sm text-[#17313A]/58">Know where you stand</p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F6F6B]">02</p>
                <h2 className="mt-2 font-bold">Area Plan</h2>
                <p className="text-sm text-[#17313A]/58">Focus on realistic areas</p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F6F6B]">03</p>
                <h2 className="mt-2 font-bold">Application Path</h2>
                <p className="text-sm text-[#17313A]/58">Prepare before applying</p>
              </div>
            </div>

            <div className="glass-card mt-3 hidden rounded-2xl p-4 lg:grid lg:grid-cols-3 lg:gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F6F6B]">Private</p>
                <p className="mt-1 text-sm font-semibold text-[#17313A]">Readiness clarity</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F6F6B]">Focused</p>
                <p className="mt-1 text-sm font-semibold text-[#17313A]">GTA area strategy</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F6F6B]">Prepared</p>
                <p className="mt-1 text-sm font-semibold text-[#17313A]">Application path</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="relative">
              <div className="float-slow relative h-[19rem] w-full overflow-hidden rounded-[2rem] border border-[#E8E4DD] bg-white shadow-2xl md:h-[22rem] lg:h-[18rem] xl:h-[20rem] 2xl:h-[22rem]">
                <HeroImageSlideshow />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17313A]/82 via-[#17313A]/18 to-transparent" />

                <div className="absolute left-5 top-5 rounded-2xl bg-white/90 px-5 py-4 text-[#17313A] shadow-xl backdrop-blur">
                  <p className="text-sm text-[#17313A]/60">Curated for</p>
                  <p className="font-bold">You</p>
                </div>

                <div className="absolute bottom-5 left-5 rounded-2xl bg-[#17313A]/90 p-5 text-white shadow-xl backdrop-blur">
                  <h3 className="text-xl font-bold">GTA Condo Living</h3>
                  <p className="mt-1 text-sm text-white/60">Find the right fit in the right area.</p>
                </div>
              </div>

              <div className="float-side static mt-3 rounded-2xl border border-[#2F6F6B]/24 bg-white/94 p-4 text-[#17313A] shadow-[0_18px_45px_rgba(23,49,58,.14)] backdrop-blur sm:absolute sm:-bottom-5 sm:right-[-1rem] sm:mt-0">
                <p className="font-bold">Rental plan note</p>
                <p className="text-sm text-[#17313A]/62">Shortlist after profile review</p>
              </div>
            </div>

            <div className="glass-card order-first rounded-[2rem] p-6 text-center lg:order-last lg:flex lg:items-center lg:gap-4 lg:p-4 lg:text-left 2xl:block 2xl:p-6 2xl:text-center">
              <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-[#2F6F6B]/32 bg-white lg:mx-0 lg:h-20 lg:w-20 lg:shrink-0 2xl:mx-auto 2xl:h-28 2xl:w-28">
                <ImageWithFallback
                  src="/behzad.jpg"
                  alt="Behzad Fard"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="mt-4 text-2xl font-bold text-[#2F6F6B] lg:mt-0 2xl:mt-4">Behzad Fard</h3>
                <p className="text-sm text-[#17313A]/80">Real Estate Agent | Property.ca Inc., Brokerage</p>
                <p className="mt-3 text-sm leading-6 text-[#17313A]/58 lg:mt-1 2xl:mt-3">
                  Helping newcomers and tenants make confident rental decisions across the GTA.
                </p>
              </div>
            </div>
          </div>
        </div>

        <LazyReviewsSection />
      </section>

      <RentalInquirySection />

      <AreaGuidesSection />

      <ServicesSection />

      <LazyRentalReadinessSection />

      <FAQSection />

      <ContactSection />

      <FooterSection variant="light" />
          </div>
</main>
  );
}
