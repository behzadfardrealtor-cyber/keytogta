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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 3h3l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v3c0 2-2 3-4 3A18 18 0 0 1 3 7c0-2 1-4 3-4Z" /></svg>
      <span className="hidden sm:inline">647-708-1144</span>
      <span className="sm:hidden">Call Behzad</span>
    </a>
  );
}
