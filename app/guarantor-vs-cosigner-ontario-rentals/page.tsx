import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FooterSection from "../components/FooterSection";
import PageViewTracker from "../components/PageViewTracker";

const siteUrl = "https://www.keytogta.ca";
const pagePath = "/guarantor-vs-cosigner-ontario-rentals";
const pageUrl = `${siteUrl}${pagePath}`;
const title = "Guarantor vs. Co-Signer for Ontario Rentals (2026) | KeyToGTA.ca";
const description =
  "Guarantor or co-signer for an Ontario rental? Learn why the agreement's wording and right to occupy matter, what to check before signing, and how to prepare without one.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "KeyToGTA.ca",
    type: "article",
    locale: "en_CA",
    images: [
      {
        url: `${siteUrl}/guarantor-lease-signing.jpg`,
        width: 1280,
        height: 853,
        alt: "Close-up of a tenant signing a lease document held on a clipboard by another person",
      },
    ],
  },
};

const heroFactRows = [
  { label: "Who may occupy?", status: "Check the agreement" },
  { label: "Payment obligation", status: "Read the exact terms" },
  { label: "How long it lasts", status: "Check the end date" },
];

const heroBadges = [
  "Labels alone do not decide tenant status",
  "Confirm the payment promise",
  "Human Rights Code applies",
  "Check renewal wording",
];

const comparisonCards = [
  {
    label: "Co-signer",
    status: "Check what they sign and promise",
    detail:
      "A person called a co-signer may sign the lease or another agreement. Check whether they have a right to occupy the unit, exactly what payments they promise to cover, and how long that promise lasts. Their name on the lease alone does not automatically make them a tenant under Ontario's Residential Tenancies Act.",
  },
  {
    label: "Guarantor",
    status: "Read the guarantee's scope",
    detail:
      "A guarantor promises to cover an obligation stated in the guarantee, often unpaid rent. The guarantee may be separate or included with lease paperwork. Do not assume it is limited to one year, rent alone, or a particular trigger: read the exact agreement and get legal advice before signing if its scope is unclear.",
  },
];

const documentSteps = [
  "Identity details appropriate to the application, provided through a secure channel.",
  "Relevant proof of income, such as pay stubs, an employment letter, or an applicable Notice of Assessment.",
  "Available credit or rental references, where relevant to the request.",
  "If bank records are requested, ask what needs to be verified and whether a less intrusive document will suffice.",
];

const noGuarantorOptions = [
  {
    title: "Explain your existing evidence",
    detail:
      "Ask which concern the landlord needs addressed. Relevant proof of income or savings, rental references, and available credit information may help explain your file. Acceptance is not guaranteed.",
  },
  {
    title: "A co-tenant or roommate with stronger income or credit",
    detail:
      "Only consider a genuine co-tenant who intends to live in the home. All parties should understand their rights and obligations before signing; adding a name solely to strengthen a file can create serious legal confusion.",
  },
  {
    title: "Building independent Canadian credit history first",
    detail:
      "If your move-in date is flexible, building a credit file and collecting reliable references can give you more information to present. No credit score guarantees approval.",
  },
];

const faqs = [
  {
    question: "What is the difference between a guarantor and a co-signer in Ontario?",
    answer:
      "The labels are often used loosely. What matters is the actual promise in the signed agreement and whether the person has a right to occupy the unit. Ontario's Landlord and Tenant Board says a person who guarantees rent does not automatically become a tenant just because their name appears in the lease. Review the wording before anyone signs.",
  },
  {
    question: "Can a landlord in Ontario require a guarantor?",
    answer:
      "A landlord may request a guarantee, but Ontario's Human Rights Code applies. The Ontario Human Rights Commission says landlords must not single out people for a guarantor requirement because they are newcomers, receive social assistance, or belong to another protected group. Ask what information the landlord needs and seek advice if a requirement appears discriminatory.",
  },
  {
    question: "Does a guarantor agreement expire when the lease renews?",
    answer:
      "Do not assume it ends after the first year or continues forever. Check the agreement's end date, renewal language, and what happens if the tenancy continues month to month. Ask a legal professional to review unclear terms before signing.",
  },
  {
    question: "What if I don't have anyone who can be my guarantor?",
    answer:
      "Ask what concern needs addressing and offer relevant, accurate evidence such as income documents, savings confirmation, or rental references. A genuine co-tenant may apply with you if they intend to live there. The landlord must assess applicants consistently with Ontario human rights rules; no particular document guarantees approval.",
  },
];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Guarantor vs. Co-Signer for Ontario Rentals (2026)",
    description,
    inLanguage: "en-CA",
    isPartOf: {
      "@type": "WebSite",
      name: "KeyToGTA.ca",
      url: siteUrl,
    },
    about: [
      { "@type": "Thing", name: "guarantor vs co-signer Ontario" },
      { "@type": "Thing", name: "rental co-signer liability" },
      { "@type": "Thing", name: "GTA rental guarantor requirements" },
    ],
    breadcrumb: {
      "@id": `${pageUrl}#breadcrumb`,
    },
    mainEntity: {
      "@id": `${pageUrl}#article`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guarantor vs. Co-Signer for Ontario Rentals",
        item: pageUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": ["Article", "BlogPosting"],
    "@id": `${pageUrl}#article`,
    headline: "Guarantor vs. Co-Signer for Ontario Rentals (2026)",
    description,
    image: `${siteUrl}/guarantor-lease-signing.jpg`,
    datePublished: "2026-08-04",
    dateModified: "2026-08-04",
    inLanguage: "en-CA",
    isAccessibleForFree: true,
    articleSection: "Ontario rental applications",
    keywords: [
      "guarantor vs co-signer Ontario",
      "rental guarantor Ontario",
      "co-signer lease Ontario",
      "GTA rental guarantor requirements",
    ],
    author: {
      "@type": "Organization",
      name: "KeyToGTA.ca",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "KeyToGTA.ca",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/keytogta-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@id": `${pageUrl}#webpage`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function GuarantorVsCosignerPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#17313A]">
      <PageViewTracker eventName="guarantor_cosigner_view" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-50 border-b border-[#E8E4DD] bg-white/88 px-6 py-5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F6F6B]/20 bg-[#DCE8E3] text-base font-bold text-[#17313A] shadow-[inset_0_1px_0_rgba(255,255,255,0.80),0_12px_28px_rgba(23,49,58,0.08)]">
              K
            </span>
            <span className="text-base font-semibold tracking-tight text-[#17313A]">
              Key to GTA
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#17313A]/72 md:flex">
            <a href="#legal-difference" className="hover:text-[#17313A]">
              Legal Difference
            </a>
            <a href="#landlord-requirement" className="hover:text-[#17313A]">
              Landlord Rules
            </a>
            <a href="#documents" className="hover:text-[#17313A]">
              Documents
            </a>
            <a href="#no-guarantor" className="hover:text-[#17313A]">
              No Guarantor
            </a>
            <a href="#faq" className="hover:text-[#17313A]">
              FAQ
            </a>
          </nav>

          <Link
            href="/#rental-match"
            className="rounded-full bg-[#2F6F6B] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(47,111,107,.20)] transition hover:scale-[1.03] hover:bg-[#17313A]"
          >
            Check Readiness
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 py-8 md:py-12 lg:py-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(110deg,rgba(247,247,242,0.94)_0%,rgba(255,255,255,0.86)_48%,rgba(220,232,227,0.68)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,24rem)] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#2F6F6B] md:text-sm">
              GTA Rental Guide
            </p>
            <h1 className="max-w-4xl text-3xl font-black leading-[1.05] tracking-tight md:text-[2.85rem] lg:text-[3rem]">
              Guarantor vs. co-signer for Ontario rentals: what&apos;s actually different
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#17313A]/72 md:text-lg">
              Landlords use &quot;guarantor&quot; and &quot;co-signer&quot;
              loosely. The obligations depend on the words a person signs
              and whether they have a right to occupy the unit. This guide
              covers what to check, Ontario human rights rules, and how to
              prepare an application if you do not have someone to ask.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#rental-match"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#2F6F6B] px-8 py-4 text-center font-extrabold text-white shadow-[0_18px_38px_rgba(47,111,107,.24)] ring-1 ring-[#2F6F6B]/20 transition hover:scale-[1.03] hover:bg-[#17313A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F6B]"
              >
                Check My Rental Readiness
              </Link>
              <a
                href="#legal-difference"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#2F6F6B]/28 px-7 py-4 text-center font-semibold text-[#17313A] transition hover:bg-[#DCE8E3]"
              >
                See the Difference
              </a>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#17313A]/68">
              General information only, not legal advice. Guarantor and
              co-signer agreements vary by landlord and by the exact wording
              of the agreement - read yours carefully, or get legal advice if
              anything is unclear.
            </p>
          </div>

          <div className="relative w-full overflow-hidden rounded-[2rem] border border-[#E8E4DD] bg-white p-3 shadow-[0_18px_50px_rgba(23,49,58,.08)] lg:justify-self-end">
            <div className="relative h-40 overflow-hidden rounded-[1.5rem] md:h-44 lg:h-40">
              <Image
                src="/guarantor-lease-signing.jpg"
                alt="Close-up of a tenant signing a lease document held on a clipboard by another person"
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent" />
            </div>

            <div className="p-3 pt-4 md:p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F6F6B]">
                Guarantor vs. co-signer snapshot
              </p>
              <p className="mt-2 text-xl font-bold leading-snug">
                Read the promise, not just the label.
              </p>

              <div className="mt-4 grid gap-2">
                {heroFactRows.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DD] bg-[#F7F7F2] px-3 py-2.5"
                  >
                    <span className="text-sm font-semibold text-[#17313A]/78">
                      {item.label}
                    </span>
                    <span className="rounded-full bg-[#2F6F6B]/12 px-3 py-1 text-xs font-bold text-[#2F6F6B]">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#E8E4DD] bg-[#F7F7F2] px-3 py-1.5 text-xs font-semibold text-[#17313A]/68"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="direct-answer" className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-[#2F6F6B]/25 bg-[#DCE8E3] p-8 md:p-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
              Direct Answer
            </p>
            <h2 className="max-w-4xl text-3xl font-bold md:text-4xl">
              What&apos;s the difference between a guarantor and a co-signer in Ontario?
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-[#17313A]/85">
              The names &quot;guarantor&quot; and &quot;co-signer&quot; do not,
              by themselves, establish who is a tenant or the exact extent of
              a payment obligation. Read the signed agreement for what the
              person promises to pay, the duration, and any right to occupy.
              The{" "}
              <a href="https://tribunalsontario.ca/documents/ltb/Interpretation%20Guidelines/21%20-%20Landlords%20Tenants%20Occupants%20and%20Residential%20Tenancies.html" className="font-semibold text-[#2F6F6B] underline underline-offset-2">
                Landlord and Tenant Board&apos;s interpretation guideline
              </a>{" "}
              says a person who guarantees rent may be named in an agreement
              without becoming a tenant if they have no right to occupy.
            </p>
          </div>
        </div>
      </section>

      <section id="legal-difference" className="bg-[#DCE8E3] px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            Legal Difference
          </p>
          <h2 className="max-w-4xl text-3xl font-bold md:text-5xl">
            Co-signer vs. guarantor: the legal difference
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {comparisonCards.map((card) => (
              <article
                key={card.label}
                className="rounded-[2rem] border border-[#E8E4DD] bg-white p-6"
              >
                <h3 className="text-xl font-bold">{card.label}</h3>
                <p className="mt-2 text-lg font-bold text-[#2F6F6B]">
                  {card.status}
                </p>
                <p className="mt-3 leading-7 text-[#17313A]/72">{card.detail}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-6 text-[#17313A]/68">
            Before anyone signs, ask for the complete agreement and identify
            the payment obligations, any right to occupy, when the promise
            begins and ends, and whether it extends on renewal. The{" "}
            <a href="https://tribunalsontario.ca/documents/ltb/Interpretation%20Guidelines/21%20-%20Landlords%20Tenants%20Occupants%20and%20Residential%20Tenancies.html" className="font-semibold text-[#2F6F6B] underline underline-offset-2">
              LTB guideline on landlords, tenants and occupants
            </a>{" "}
            explains why a name or title alone does not settle tenant status.
          </p>
        </div>
      </section>

      <section id="landlord-requirement" className="bg-white px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            Landlord Rules
          </p>
          <h2 className="max-w-4xl text-3xl font-bold md:text-5xl">
            Can a landlord in Ontario require one?
          </h2>

          <div className="mt-10 max-w-3xl rounded-[2rem] bg-[#F7F7F2] p-6 md:p-8">
            <p className="leading-7 text-[#17313A]/72">
              Ontario permits guarantees in rental screening, subject to
              human rights protections. A landlord cannot simply impose a
              guarantor requirement on an applicant because they are a
              newcomer, receive social assistance, or belong to another
              group protected by the Human Rights Code.
            </p>
            <p className="mt-4 leading-7 text-[#17313A]/72">
              See the{" "}
              <a href="https://www.ohrc.on.ca/en/policy-human-rights-and-rental-housing/v-identifying-discrimination-rental-housing" className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]">
                Ontario Human Rights Commission policy on guarantors
              </a>{" "}
              for the screening rules. For a broader overview, see our{" "}
              <Link
                href="/ontario-tenant-rights-gta"
                className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
              >
                Ontario tenant rights guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="documents" className="bg-[#DCE8E3] px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            Documents
          </p>
          <h2 className="max-w-4xl text-3xl font-bold md:text-5xl">
            What documents will my guarantor or co-signer need?
          </h2>
          <p className="mt-5 max-w-3xl leading-8 text-[#17313A]/72">
            Requirements vary by landlord and the agreement. Ask which
            information is needed to assess the proposed guarantee and
            share relevant records through a secure channel only after
            checking the recipient and purpose.
          </p>

          <ul className="mt-8 max-w-3xl space-y-2">
            {documentSteps.map((step) => (
              <li key={step} className="flex gap-3 leading-7 text-[#17313A]/72">
                <span className="text-[#2F6F6B]">•</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-3xl leading-7 text-[#17313A]/72">
            See our{" "}
            <Link
              href="/rental-documents/checklist-ontario"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              Ontario rental application checklist
            </Link>{" "}
            for the full list landlords typically expect, and our{" "}
            <Link
              href="/credit-score-rental-application-gta"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              credit score guide
            </Link>{" "}
            to understand credit information in a rental application.
          </p>
        </div>
      </section>

      <section id="renewal" className="bg-white px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            Renewals
          </p>
          <h2 className="max-w-4xl text-3xl font-bold md:text-5xl">
            Does the guarantee end when the lease renews?
          </h2>

          <div className="mt-10 max-w-3xl rounded-[2rem] bg-[#F7F7F2] p-6 md:p-8">
            <p className="leading-7 text-[#17313A]/72">
              Do not assume a guarantee ends after the initial lease term.
              Check its dates, the renewal language, and whether it covers
              a month-to-month continuation. Its duration depends on the
              actual agreement, not a universal 12-month rule.
            </p>
            <p className="mt-4 leading-7 text-[#17313A]/72">
              This is worth reading carefully on both sides before signing -
              a guarantor who assumes their commitment ends after a year
              could be surprised to find it renews automatically, and a
              tenant relying on that guarantee could be surprised to find it
              didn&apos;t.
            </p>
          </div>
        </div>
      </section>

      <section id="no-guarantor" className="bg-[#DCE8E3] px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            No Guarantor Available
          </p>
          <h2 className="max-w-4xl text-3xl font-bold md:text-5xl">
            No guarantor available? Ways to prepare
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {noGuarantorOptions.map((option) => (
              <article
                key={option.title}
                className="rounded-[2rem] border border-[#E8E4DD] bg-white p-6"
              >
                <h3 className="text-lg font-bold text-[#2F6F6B]">
                  {option.title}
                </h3>
                <p className="mt-3 leading-7 text-[#17313A]/72">
                  {option.detail}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-3xl leading-7 text-[#17313A]/72">
            See our{" "}
            <Link
              href="/credit-score-rental-application-gta"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              credit score guide
            </Link>{" "}
            for how credit information may fit into your file.
            If a thin or missing Canadian credit file is the real issue, see
            our{" "}
            <Link
              href="/rent-toronto-without-canadian-credit"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              guide to renting without Canadian credit history
            </Link>{" "}
            for other information you may be able to provide.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-[#17313A]">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
              Next Step
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">
              Applying with a guarantor or co-signer?
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-[#17313A]/72">
              Once you know which one applies to your situation, see our{" "}
              <Link
                href="/rental-documents/checklist-ontario"
                className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
              >
                Ontario rental application checklist
              </Link>{" "}
              for the documents landlords typically expect, or use the Key to
              GTA Rental Readiness tool to review your full file before you
              apply.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#17313A] p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#DCE8E3]">
              Free readiness check
            </p>
            <p className="mt-3 leading-7 text-white/75">
              It takes a few minutes and gives you a clearer view of where
              your application is strong, what may need work, and what to
              prepare next.
            </p>
            <Link
              href="/#rental-match"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#2F6F6B] px-6 py-4 text-center font-bold text-white transition hover:bg-[#DCE8E3] hover:text-[#17313A]"
            >
              Start Rental Readiness
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#DCE8E3] px-6 py-20 text-[#17313A]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            FAQ
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            Guarantor vs. co-signer FAQ
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#17313A]/68">
            General information only, not legal advice - agreements vary by
            landlord and by the specific wording used.
          </p>

          <div className="mt-10 grid gap-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[2rem] border border-[#E8E4DD] bg-white p-6"
              >
                <h3 className="text-xl font-bold">{faq.question}</h3>
                <p className="mt-3 leading-7 text-[#17313A]/72">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FooterSection variant="light" />
    </main>
  );
}
