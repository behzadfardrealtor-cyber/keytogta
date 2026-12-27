"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "../lib/analytics";

export default function GuideInquiryLink({ placement, className, children, topic = "proof-of-funds" }: {
  topic?: "proof-of-funds" | "credit-score";
  placement: "hero" | "article_end";
  className: string;
  children: ReactNode;
}) {
  const sourcePage = topic === "credit-score"
    ? "/credit-score-rental-application-gta"
    : "/proof-of-funds-rental-application-ontario";
  return (
    <Link
      href={`/?topic=${topic}#rental-inquiry`}
      className={className}
      onClick={() => trackEvent("rental_inquiry_cta_click", {
        source_page: sourcePage,
        placement,
      })}
    >
      {children}
    </Link>
  );
}
