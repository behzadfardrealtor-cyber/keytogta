"use client";

import { trackEvent } from "../lib/analytics";

export default function HeaderCall() {
  return (
    <a
      href="tel:+16477081144"
      onClick={() =>
        trackEvent("contact_click", {
          contact_method: "phone",
          placement: "header",
          source_page: window.location.pathname,
        })
      }
      className="rounded-full bg-[#17313A] px-4 py-3 text-xs font-semibold text-white hover:bg-[#215e56] sm:text-sm"
    >
      <span className="hidden sm:inline">647-708-1144</span>
      <span className="sm:hidden">Call Behzad</span>
    </a>
  );
}
