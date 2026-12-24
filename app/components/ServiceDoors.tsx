"use client";

import Link from "next/link";
import { trackEvent } from "../lib/analytics";
import type { PointerEvent } from "react";

const services = [
  {
    name: "Rent", href: "#rental-inquiry", detail: "Get a rental shortlist",
    icon: "M3 43h42M7 43V16h12v27m0-33V6h17v37m0-22h6v22M11 21h4m-4 6h4m-4 6h4m9-21h7m-7 6h7m-7 6h7m-7 6h7m-6 13v-7h5v7",
  },
  {
    name: "Buy", href: "/buy", detail: "Find homes within budget",
    icon: "M2 43h44M7 43V23L24 8l17 15v20M2 22 24 3l22 19M19 43V29h10v14M11 28h4v6h-4zM33 28h4v6h-4zM21 19h6v5h-6z",
  },
  {
    name: "Sell", href: "/sell", detail: "Request a home evaluation",
    icon: "M5 43h14M10 43V5h4v38M4 10h6m4 0h30v4H14m7 0v6m17-6v6M18 20h24v17H18zM25 28l5-4 5 4m-8-1v6h6v-6",
  },
];

function tilt(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--pitch", (0.5 - (e.clientY - rect.top) / rect.height) * 7 + "deg");
  el.style.setProperty("--yaw", ((e.clientX - rect.left) / rect.width - 0.5) * 9 + "deg");
}

export default function ServiceDoors() {
  return (
    <nav aria-label="Choose a service" className="doors estate-wrap">
      {services.map(({ name, detail, icon, href }) => (
        <Link key={name} href={href} onPointerMove={tilt}
          onClick={() => trackEvent("service_select", { service: name.toLowerCase(), placement: "home_hero", source_page: "/" })}>
          <svg viewBox="0 0 48 48" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinejoin="round" aria-hidden="true">
            <path d={icon} />
          </svg>
          <span><strong>{name}</strong>{detail}</span>
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M1 10h28m-9-9 9 9-9 9"/>
          </svg>
        </Link>
      ))}
    </nav>
  );
}
