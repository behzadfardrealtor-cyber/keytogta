import type { Metadata } from "next";
import { socialMetadata } from "../lib/social-metadata";
import Link from "next/link";
import FooterSection from "../components/FooterSection";

const title = "Privacy Policy | Key to GTA";
const description =
  "How Key to GTA collects, uses, and protects information from visitors, renters, buyers and sellers.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata({ title, description, url: "https://www.keytogta.ca/privacy" }),
  alternates: {
    canonical: "https://www.keytogta.ca/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#17313A]">
      <header className="border-b border-[#E8E4DD] px-6 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F6F6B]/20 bg-[#DCE8E3] text-base font-bold text-[#17313A] shadow-[inset_0_1px_0_rgba(255,255,255,0.80),0_12px_28px_rgba(23,49,58,0.08)]">
              K
            </span>
            <span className="text-base font-semibold tracking-tight text-[#17313A]">
              Key to GTA
            </span>
          </Link>
        </div>
      </header>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2F6F6B]">
            Legal
          </p>
          <h1 className="text-3xl font-black tracking-tight md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#17313A]/68">Last updated: December 2026</p>

          <p className="mt-8 max-w-3xl leading-8 text-[#17313A]/72">
            This policy explains what information Key to GTA collects when
            you visit keytogta.ca, why I collect it, and how it is used.
            Browsing the site or downloading the checklist does not subscribe
            you to email updates.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Information I collect</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-[#17313A]/72">
            <li>
              Usage data collected automatically through Google Analytics and
              Microsoft Clarity, such as pages visited, time on site, device
              and browser type, approximate location, and how you interact
              with the page (including session recordings and heatmaps via
              Microsoft Clarity).
            </li>
            <li>
              Information you provide directly, such as when you submit the
              buyer or seller inquiry, short rental inquiry, Rental Readiness form, or matching rental options button.
              This can include your name, email, phone number, and details
              about your property, search, budget and timeline. The purchase and sale calculators run locally. Their figures are not sent with the inquiry.
            </li>
            <li>
              If you choose to subscribe on the checklist page, I collect the
              name you enter, your email address, and the page where you signed up.
              You can download the PDF without subscribing.
            </li>
          </ul>

          <h2 className="mt-12 text-2xl font-bold">How I use this information</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            I use analytics data to understand how visitors use this site so
            I can improve it. Information submitted through my forms is
            used to review your inquiry, follow up with relevant
            options, and provide the services requested. Form submissions are
            sent to me for review and are not sold to third parties.
          </p>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            If you opt in to email updates, your address is saved in the
            checklist subscriber list for occasional GTA rental guidance.
            You can ask to stop these emails or have your address removed by
            contacting me at the address below.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Analytics and cookies</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            This site uses Google Analytics and Microsoft Clarity, both of
            which may set cookies or use similar technology in your browser
            to collect usage information. These tools are operated by Google
            and Microsoft under their own privacy policies. You can opt out
            of Google Analytics tracking using the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            , or adjust cookie settings directly in your browser.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Data retention</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            I keep form submissions for as long as reasonably needed to
            follow up on your inquiry and to maintain accurate records.
            Analytics data is retained according to the default retention
            settings of Google Analytics and Microsoft Clarity.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Your choices</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            You can browse this site and download the checklist without
            submitting a form. If you have submitted information and would like it
            removed or corrected, contact me using the details below.
          </p>

          <h2 className="mt-12 text-2xl font-bold">Contact</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#17313A]/72">
            Questions about this policy or your information can be sent to{" "}
            <a
              href="mailto:behzadfard.realtor@gmail.com"
              className="text-[#2F6F6B] underline underline-offset-2 hover:text-[#17313A]"
            >
              behzadfard.realtor@gmail.com
            </a>
            .
          </p>
        </div>
      </section>

      <FooterSection variant="light" />
    </main>
  );
}
