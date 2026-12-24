"use client";

import { useRef, useState, type FormEvent } from "react";
import { createLeadId, trackEvent } from "../lib/analytics";
import { submitLead } from "../lib/submit-lead";

const input =
  "mt-1.5 block min-h-12 w-full rounded-lg border border-[#A5BBB6] bg-white p-3 text-base font-normal text-[#17313A]";

export default function PropertyInquiry({ mode }: { mode: "buy" | "sell" }) {
  const buy = mode === "buy";
  const clientType = buy ? "Buyer" : "Seller";
  const requestType = buy ? "Home search" : "Home evaluation";
  const [stage, setStage] = useState<"idle" | "waiting" | "sent" | "unknown">(
    "idle",
  );
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const locked = useRef(false);
  const started = useRef(false);
  const tags = { form_name: mode + "_inquiry", source_page: "/" + mode };
  const mail =
    "mailto:behzadfard.realtor@gmail.com?subject=" +
    encodeURIComponent("Key to GTA | " + requestType + " " + reference);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) || "").trim();
    const name = read("name"),
      email = read("email"),
      phone = read("phone"),
      area = read("area") || "GTA";
    const propertyType = read("propertyType") || "To discuss",
      question = read("question"),
      budget = read("budget"),
      moveIn = read("timeline") || "Flexible";
    const normalizedPhone = phone.replace(/\D/g, "");
    if (
      !name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
      (phone && !/^\d{7,15}$/.test(normalizedPhone))
    ) {
      setError(
        "Enter your name and a valid email. If you add a phone number, use 7 to 15 digits.",
      );
      trackEvent("form_validation_error", tags);
      return;
    }
    locked.current = true;
    setError("");
    setStage("waiting");
    const leadId = createLeadId();
    setReference(leadId);
    const notes = [
      requestType,
      propertyType,
      area,
      moveIn,
      budget && "Max CAD " + budget,
      question,
    ]
      .filter(Boolean)
      .join(" | ");
    try {
      trackEvent("form_submit_attempt", tags);
      await submitLead(buy ? "buyer_inquiry" : "seller_inquiry", {
        leadId,
        name,
        email,
        phone,
        normalizedPhone,
        area,
        propertyType,
        question,
        budget,
        moveIn,
        clientType,
        requestType,
        matchType: requestType,
        leadSource: "Key to GTA Website",
        priority: "Review",
        result: "Pending personal review",
        status: "New Lead",
        followUpStage: "Initial",
        nextAction: buy
          ? "Discuss buyer search and viewings"
          : "Discuss comparable sales and sale timing",
        notes,
        sourceUrl: window.location.origin + "/" + mode,
      });
    } catch {
      setStage("unknown");
      trackEvent("form_delivery_unconfirmed", tags);
      return;
    }
    setStage("sent");
    trackEvent("generate_lead", {
      ...tags,
      lead_type: mode + "_inquiry",
      lead_id: leadId,
    });
  }
  return (
    <section
      id="request"
      className="scroll-mt-4 rounded-2xl border border-[#D4DFDA] bg-white p-5 text-[#17313A] shadow-[0_12px_42px_rgba(23,49,58,.08)] md:p-7"
    >
      <h2 className="text-2xl font-bold tracking-tight">
        {buy ? "Request a home shortlist" : "Request a home evaluation"}
      </h2>
      <p className="mt-2 text-sm leading-6">
        {buy
          ? "I’ll follow up to confirm your priorities and discuss suitable homes."
          : "I’ll contact you to confirm the property details before researching comparable sales."}
      </p>
      <div role="status" aria-live="polite">
        {stage === "sent" && (
          <p className="mt-5 rounded-lg bg-[#e5f2ec] p-4">
            Request received. I’ll reply by email. Your reference is {reference}
            .
          </p>
        )}
        {stage === "unknown" && (
          <p className="mt-5 rounded-lg bg-amber-50 p-4">
            Delivery is unconfirmed. Please call or email me with reference{" "}
            {reference} before submitting again.
          </p>
        )}
      </div>
      {(stage === "idle" || stage === "waiting") && (
        <form
          method="post"
          data-clarity-mask="true"
          className="mt-5"
          onSubmit={submit}
          onChange={() => {
            if (!started.current) {
              started.current = true;
              trackEvent("form_start", tags);
            }
          }}
        >
          <fieldset
            disabled={stage === "waiting"}
            className="grid min-w-0 gap-4 text-sm font-semibold"
          >
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                maxLength={100}
                required
                className={input}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                maxLength={150}
                required
                className={input}
              />
            </label>
            <label>
              {buy ? "Preferred area" : "Neighbourhood or nearest intersection"}{" "}
              (optional)
              <input
                name="area"
                placeholder={
                  buy ? "e.g. North York or Markham" : "e.g. Yonge & Finch"
                }
                maxLength={120}
                className={input}
              />
            </label>
            <details>
              <summary className="cursor-pointer py-2 text-[#215e56]">
                {buy
                  ? "Add a budget, listing or preferences"
                  : "Add property details or timing"}{" "}
                (optional)
              </summary>
              <div className="grid gap-3 pt-2">
                <label>
                  Property type
                  <select name="propertyType" className={input}>
                    <option value="">To discuss</option>
                    {[
                      "Condo",
                      "Townhouse",
                      "Semi-detached",
                      "Detached",
                      "Other",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                {buy && (
                  <label>
                    Maximum price (CAD)
                    <input
                      type="number"
                      name="budget"
                      min="1"
                      max="999999999"
                      className={input}
                    />
                  </label>
                )}
                <label>
                  Timing
                  <select name="timeline" className={input}>
                    {[
                      "Flexible",
                      "Within 3 months",
                      "3 to 6 months",
                      "Over 6 months",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    maxLength={30}
                    autoComplete="tel"
                    className={input}
                  />
                </label>
                <label>
                  {buy
                    ? "Listing link or must-haves"
                    : "Bedrooms, upgrades or questions"}
                  <textarea
                    name="question"
                    rows={3}
                    maxLength={400}
                    className={input}
                  />
                </label>
              </div>
            </details>
            <p className="text-xs font-normal leading-5 text-[#405761]">
              Behzad will use these details to respond to this inquiry. No
              marketing signup. Please leave out private financial documents.{" "}
              <a className="underline" href="/privacy">
                Privacy policy
              </a>
            </p>
            {error && (
              <p role="alert" className="text-red-800">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="min-h-13 cursor-pointer rounded-xl bg-[#21655F] p-3 text-base font-bold text-white hover:bg-[#17313A] disabled:opacity-60"
            >
              {stage === "waiting"
                ? "Sending…"
                : buy
                  ? "Request my shortlist"
                  : "Request my evaluation"}
            </button>
          </fieldset>
        </form>
      )}
      <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm font-semibold text-[#215e56] underline underline-offset-4">
        <a
          href={mail}
          onClick={() =>
            trackEvent("contact_click", { ...tags, contact_method: "email" })
          }
        >
          Email Behzad
        </a>
        <a
          href="tel:+16477081144"
          onClick={() =>
            trackEvent("contact_click", { ...tags, contact_method: "phone" })
          }
        >
          Call 647-708-1144
        </a>
      </div>
    </section>
  );
}
