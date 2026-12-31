"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { areaLinks } from "../home-page-data";
import { trackEvent } from "../lib/analytics";

export default function AreaGuidesSection() {
  const [selected, setSelected] = useState(areaLinks.length - 1);
  const area = areaLinks[selected];
  const slug = area.href.split("/").pop()!;

  return (
    <section id="areas" className="neighbourhoods">
      <div className="estate-wrap">
        <p className="kicker">Your place in the GTA</p>
        <div className="neighbourhood-head">
          <h2>Six areas.<br /><em>Find your neighbourhood.</em></h2>
          <p>Explore the commute, local character and everyday costs before choosing where to live.</p>
        </div>
        <div className="neighbourhood-layout">
          <nav className="neighbourhood-list" aria-label="Explore GTA neighbourhoods">
            {areaLinks.map((item, index) => (
              <div key={item.href} className="neighbourhood-row" data-active={selected === index}>
                <button type="button" aria-pressed={selected === index} aria-controls="neighbourhood-preview"
                  onClick={() => {
                    setSelected(index);
                    trackEvent("area_preview", { area: item.name, source_page: "/" });
                  }}>
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                </button>
                <Link href={item.href} aria-label={`Read the ${item.name} rental guide`} title={`Read the ${item.name} rental guide`}>→</Link>
              </div>
            ))}
          </nav>
          <div className="neighbourhood-preview" id="neighbourhood-preview">
            <div className="neighbourhood-photo" key={area.href}>
              <Image src={area.image} alt="" fill quality={75} sizes="(min-width: 900px) 55vw, 92vw" />
            </div>
            <div className="neighbourhood-caption">
              <p className="neighbourhood-selected" aria-live="polite">{area.name}</p>
              <div className="neighbourhood-actions">
                <Link className="editorial-button cream-button" href={area.href}>Explore the area <span aria-hidden="true">→</span></Link>
                <a className="editorial-text light-text" href={`/?area=${slug}#rental-inquiry`}>Find a rental here <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </div>
        <div className="neighbourhood-foot">
          <Link href="/rental-guides">All rental guides <span aria-hidden="true">→</span></Link>
          <Link href="/rental-documents/checklist-ontario">Prepare your application <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
