"use client";

import Link from "next/link";
import { trackEvent } from "../lib/analytics";

export default function AreaInquiryLink({ area, areaName, placement }: {
  area: string;
  areaName: string;
  placement: "header" | "hero" | "article_end";
}) {
  return (
    <Link
      href={`/?area=${encodeURIComponent(area)}#rental-inquiry`}
      className={placement === "header"
        ? "shrink-0 rounded-full bg-[#2F6F6B] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(47,111,107,.20)] transition hover:scale-[1.03] hover:bg-[#17313A]"
        : "inline-flex justify-center rounded-xl bg-[#2F6F6B] px-6 py-4 font-semibold text-white ring-1 ring-[#2F6F6B]/20 transition hover:scale-[1.03] hover:bg-[#17313A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F6B]"}
      onClick={() => trackEvent("rental_inquiry_cta_click", {
        source_page: `/rent/${area}`,
        placement,
      })}
    >
      {placement === "header" ? "Ask Behzad" : `Request a ${areaName} shortlist`}
    </Link>
  );
}
