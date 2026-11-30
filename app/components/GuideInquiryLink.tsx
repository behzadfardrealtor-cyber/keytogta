"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "../lib/analytics";

export default function GuideInquiryLink({ placement, className, children }: {
  placement: "hero" | "article_end";
  className: string;
  children: ReactNode;
}) {
  return (
    <Link
      href="/?topic=proof-of-funds#rental-inquiry"
      className={className}
      onClick={() => trackEvent("rental_inquiry_cta_click", {
        source_page: "/proof-of-funds-rental-application-ontario",
        placement,
      })}
    >
      {children}
    </Link>
  );
}
