"use client";

import { trackEvent } from "../lib/analytics";

export default function RentalContact({ areaName, source }: { areaName?: string; source: string }) {
  const subject = areaName ? `Key to GTA | ${areaName} viewing request` : "Key to GTA | Proof of funds question";
  const body = areaName
    ? `Hi Behzad, could you check if this rental in ${areaName} is still available and help arrange a viewing?\r\n\r\nListing link or address: \r\nMove-in date: \r\nPreferred viewing times: `
    : "Hi Behzad, I’m applying for a GTA rental and have a question about proof of funds.\r\n\r\nArea: \r\nWhat the listing asks for: \r\nMy question: ";
  const email = `mailto:behzadfard.realtor@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  function contact(method: "email" | "phone") {
    trackEvent("contact_click", {
      contact_method: method, source_page: source,
      placement: areaName ? "listing_check" : "proof_question",
    });
  }
  const link = "inline-flex min-h-11 items-center font-semibold text-[#215E56] underline underline-offset-4 hover:text-[#17313A] focus-visible:outline-2 focus-visible:outline-offset-4";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm">
      <a href={email} className={link} onClick={() => contact("email")}>
        {areaName ? "Email Behzad a listing" : "Email a question without attachments"}
      </a>
      <a href="tel:+16477081144" className={link} onClick={() => contact("phone")}>Call 647-708-1144</a>
    </div>
  );
}
