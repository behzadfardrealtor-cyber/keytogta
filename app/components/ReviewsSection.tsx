"use client";

import { useState } from "react";
import { reviews } from "../home-page-data";

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const review = reviews[current];
  return (
    <section className="testimonials estate-wrap" aria-label="Client reviews">
      <p className="kicker">Client reviews</p>
      <figure aria-live="polite" aria-atomic="true">
        <blockquote>“{review.quote}”</blockquote>
        <figcaption>{review.name}</figcaption>
      </figure>
      <div>
        <button type="button" aria-label="Previous review" onClick={() => setCurrent((current + reviews.length - 1) % reviews.length)}>←</button>
        <span>{current + 1} / {reviews.length}</span>
        <button type="button" aria-label="Next review" onClick={() => setCurrent((current + 1) % reviews.length)}>→</button>
        <a href="https://www.google.com/maps?cid=12361995150296067379" target="_blank" rel="noreferrer">Read reviews on Google ↗</a>
      </div>
    </section>
  );
}
