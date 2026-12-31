"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createLeadId, trackEvent } from "../lib/analytics";
import { submitLead } from "../lib/submit-lead";
import { getConfirmedLead, leadSessionEvent, rememberConfirmedLead } from "../lib/lead-session";

type Inquiry = {
  name: string;
  email: string;
  phone: string;
  area: string;
  otherArea: string;
  moveIn: string;
  propertyType: string;
  budget: string;
  bedrooms: string;
  parking: string;
  question: string;
};

const initialInquiry: Inquiry = {
  name: "", email: "", phone: "", area: "", otherArea: "", moveIn: "",
  propertyType: "", budget: "", bedrooms: "", parking: "", question: "",
};

function validateInquiry(form: Inquiry) {
  const errors: Record<string, string> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!form.email.trim() && !form.phone.trim()) errors.contact = "Enter an email or a phone number so Behzad can reply.";
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  const digits = form.phone.replace(/\D/g, "");
  if (form.phone.trim() && (digits.length < 7 || digits.length > 15)) errors.phone = "Enter a phone number with 7 to 15 digits, including the country code if needed.";
  if (!form.area) errors.area = "Choose a preferred area.";
  if (form.area === "Other GTA area" && !form.otherArea.trim()) errors.otherArea = "Tell Behzad which GTA area you prefer.";
  if (!form.moveIn) errors.moveIn = "Choose your move-in timing.";
  if (!form.propertyType) errors.propertyType = "Choose a property type.";
  if (form.budget && (!Number.isFinite(Number(form.budget)) || Number(form.budget) <= 0)) errors.budget = "Enter a positive monthly budget or leave it blank.";
  return errors;
}

const control = "mt-2 min-h-12 w-full rounded-xl border border-[#C9D8D1] bg-white px-4 py-3 text-base text-[#17313A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6F6B]";
const calculatorTopic = "GTA Rental Cost Calculator";

export default function RentalInquirySection() {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<Inquiry>(initialInquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [reference, setReference] = useState("");
  const [existingReference, setExistingReference] = useState<string | null>(null);
  const [guideTopic, setGuideTopic] = useState<string | null>(null);
  const started = useRef(false);
  const active = useRef(false);
  const attribution = guideTopic === calculatorTopic ? { inquiry_topic: "rental_cost" }
    : guideTopic === "Proof of Funds guide" ? { inquiry_topic: "proof_of_funds" }
    : guideTopic === "Credit score guide" ? { inquiry_topic: "credit_score" }
    : guideTopic === "Rental timing guide" ? { inquiry_topic: "rental_timing" }
    : guideTopic ? { inquiry_topic: "area_guide", source_guide: guideTopic } : {};

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const areas: Record<string, string> = {
      "north-york": "North York", toronto: "Toronto", vaughan: "Vaughan",
      "richmond-hill": "Richmond Hill", markham: "Markham", scarborough: "Scarborough",
    };
    const area = search.get("area");
    const timeout = window.setTimeout(() => {
      setMounted(true);
      if (search.get("topic") === "proof-of-funds") setGuideTopic("Proof of Funds guide");
      if (search.get("topic") === "credit-score") setGuideTopic("Credit score guide");
      if (search.get("topic") === "rental-timing") setGuideTopic("Rental timing guide");
      if (search.get("topic") === "rental-cost") setGuideTopic(calculatorTopic);
      if (area && Object.hasOwn(areas, area)) {
        const stations: Record<string,string> = {
          "vaughan/vmc":"Vaughan Metropolitan Centre",
          "north-york/bayview-village":"Bayview Village",
          "north-york/willowdale":"Willowdale"
        };
        const station = stations[area + "/" + search.get("near")];
        setForm((previous) => ({ ...previous, area: areas[area],
          ...(station ? {propertyType:"Condo",question:"Preferred neighbourhood: " + station + ". "} : {})
        }));
        setGuideTopic(`${station || areas[area]} rental guide`);
      }
    }, 0);
    const refresh = () => setExistingReference(getConfirmedLead());
    refresh();
    window.addEventListener(leadSessionEvent, refresh);
    return () => { window.clearTimeout(timeout); window.removeEventListener(leadSessionEvent, refresh); };
  }, []);

  function update(field: keyof Inquiry, value: string) {
    if (!started.current) {
      started.current = true;
      trackEvent("form_start", { form_name: "rental_inquiry", ...attribution });
    }
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      if (field === "email" || field === "phone") delete next.contact;
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current || sent || unconfirmed) return;
    const previous = getConfirmedLead();
    if (previous) { setExistingReference(previous); return; }
    const nextErrors = validateInquiry(form);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      const target = event.currentTarget;
      requestAnimationFrame(() => {
        const first = target.querySelector<HTMLElement>('[aria-invalid="true"]');
        if (first) {
          const group = first.closest("details");
          if (group) group.open = true;
          first.focus();
          first.scrollIntoView({ block: "center" });
        }
      });
      trackEvent("form_validation_error", { form_name: "rental_inquiry", invalid_fields: Object.keys(nextErrors).join(","), ...attribution });
      return;
    }

    setErrors({});
    active.current = true;
    setSending(true);
    const leadId = createLeadId();
    setReference(leadId);
    const area = form.area === "Other GTA area" ? form.otherArea.trim() : form.area;
    const notes = [
      guideTopic ? `Started from: ${guideTopic}` : "",
      `Property type: ${form.propertyType}`,
      form.bedrooms ? `Bedrooms: ${form.bedrooms}` : "",
      form.parking ? `Parking: ${form.parking}` : "",
      form.question.trim() ? `Question: ${form.question.trim()}` : "",
    ].filter(Boolean).join(" | ");
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      normalizedPhone: form.phone.replace(/\D/g, ""),
      area,
      moveIn: form.moveIn,
      propertyType: form.propertyType,
      bedrooms: form.bedrooms,
      parking: form.parking || "Not specified",
      budget: form.budget,
      question: form.question.trim(),
      income: "", credit: "", paystubs: "Not asked", creditReport: "Not asked", jobLetter: "Not asked", applicants: "Not asked",
      leadId,
      leadSource: "Key to GTA Website",
      clientType: "Renter",
      matchType: "Rental Inquiry",
      score: "", result: "Pending personal review", priority: "Review",
      nextAction: "Review search preferences and contact renter",
      notes,
      status: "New Lead", followUpStage: "Initial",
      requestType: "Rental Inquiry",
      sourceUrl: window.location.origin + window.location.pathname + window.location.search,
    };

    try {
      trackEvent("form_submit_attempt", { form_name: "rental_inquiry", ...attribution });
      await submitLead("rental_inquiry", payload);
      setSent(true);
      rememberConfirmedLead(leadId);
      trackEvent("generate_lead", { lead_source: "inquiry_form", lead_type: "rental_inquiry", lead_id: leadId, ...attribution });
    } catch {
      setUnconfirmed(true);
      trackEvent("form_delivery_unconfirmed", { form_name: "rental_inquiry", ...attribution });
    } finally {
      active.current = false;
      setSending(false);
    }
  }

  return (
    <section id="rental-inquiry" className="scroll-mt-24 px-6 pb-24 pt-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-[#E8E4DD] bg-[#DCE8E3]/85 p-6 shadow-[0_20px_60px_rgba(23,49,58,.08)] md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F6F6B]">Rental search</p>
          <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
            {guideTopic === "Proof of Funds guide" ? "Ask about documents or request a shortlist" : "Get a rental shortlist"}
          </h2>
          <p className="mt-5 leading-7 text-[#17313A]/80">Tell me where and when you want to move. If you have a listing in mind, add its address in the optional question box.</p>
          <p className="mt-4 text-sm leading-6 text-[#17313A]/80">I’ll reply by email or phone. You don’t need a credit score, proof of income or documents to start.</p>
          {guideTopic && <p className="mt-4 rounded-xl border border-[#2F6F6B]/25 bg-white/80 p-4 text-sm leading-6">{["area_guide", "rental_timing"].includes(attribution.inquiry_topic ?? "") ? "For a shortlist, include your rent limit and any must-haves below." : "Add your question below. Please leave out personal financial details."}</p>}
          <a href="#rental-match" className="mt-6 inline-block font-semibold text-[#246860] underline underline-offset-4">Check your rental readiness →</a>
        </div>

        <div className="rounded-[1.5rem] bg-white p-5 shadow-sm md:p-8">
          {sent ? (
            <div role="status" className="rounded-2xl border border-green-300 bg-green-50 p-5 text-green-900">
              <h3 className="text-xl font-bold">Your request was sent to Behzad.</h3>
              <p className="mt-2">He can review your search and contact you using the details you provided. Your reference is {reference}.</p>
            </div>
          ) : existingReference ? (
            <div role="status" className="rounded-2xl border border-[#C9D8D1] bg-[#F7F7F2] p-5 text-[#17313A]">
              <h3 className="text-xl font-bold">Your rental request is already sent.</h3>
              <p className="mt-2">Behzad has your request under reference {existingReference}. To add details, email him with this reference instead of sending a second form.</p>
              <a className="mt-3 inline-block font-semibold underline" href={`mailto:behzadfard.realtor@gmail.com?subject=Rental%20request%20${encodeURIComponent(existingReference)}`}>Email Behzad</a>
            </div>
          ) : unconfirmed ? (
            <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
              <h3 className="text-xl font-bold">We could not confirm delivery.</h3>
              <p className="mt-2">Please email Behzad with reference {reference} rather than sending this form again.</p>
              <a className="mt-3 inline-block font-semibold underline" href={`mailto:behzadfard.realtor@gmail.com?subject=Rental%20inquiry%20${encodeURIComponent(reference)}`}>Email Behzad</a>
            </div>
          ) : (
            <form data-clarity-mask="true" noValidate onSubmit={submit} aria-label="Short rental inquiry">
              <p className="text-sm text-[#17313A]/75">Fields marked * are required. Provide at least one way to reply.</p>
              {Object.keys(errors).length > 0 && (
                <div role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                  <p className="font-bold">Please check:</p>
                  <ul className="mt-1 list-disc pl-5">{Object.values(errors).map((message) => <li key={message}>{message}</li>)}</ul>
                </div>
              )}
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-semibold">Name *
                  <input className={control} autoComplete="name" required maxLength={100} value={form.name} aria-invalid={Boolean(errors.name)} onChange={(e) => update("name", e.target.value)} />
                </label>
                <label className="block text-sm font-semibold">Preferred area *
                  <select className={control} required value={form.area} aria-invalid={Boolean(errors.area)} onChange={(e) => update("area", e.target.value)}>
                    <option value="">Choose an area</option>
                    {["North York", "Toronto", "Vaughan", "Richmond Hill", "Markham", "Scarborough", "Other GTA area"].map((area) => <option key={area}>{area}</option>)}
                  </select>
                </label>
                {form.area === "Other GTA area" && <label className="block text-sm font-semibold md:col-span-2">Which area? *
                  <input className={control} maxLength={80} value={form.otherArea} aria-invalid={Boolean(errors.otherArea)} onChange={(e) => update("otherArea", e.target.value)} />
                </label>}
                <label className="block text-sm font-semibold">Move-in timing *
                  <select className={control} required value={form.moveIn} aria-invalid={Boolean(errors.moveIn)} onChange={(e) => update("moveIn", e.target.value)}>
                    <option value="">Choose a timeline</option>
                    <option>Within 30 days</option><option>In 1–2 months</option><option>Later / just exploring</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold">Property type *
                  <select className={control} required value={form.propertyType} aria-invalid={Boolean(errors.propertyType)} onChange={(e) => update("propertyType", e.target.value)}>
                    <option value="">Choose a type</option><option>Condo</option><option>House</option><option>Either</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold">Email
                  <input className={control} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={150} value={form.email} aria-invalid={Boolean(errors.email || errors.contact)} onChange={(e) => update("email", e.target.value)} />
                </label>
                <label className="block text-sm font-semibold">Phone (including international)
                  <input className={control} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} placeholder="+1 647 555 1234" value={form.phone} aria-invalid={Boolean(errors.phone || errors.contact)} onChange={(e) => update("phone", e.target.value)} />
                </label>
              </div>
              <details key={guideTopic ?? "default"} open={Boolean(guideTopic)} className="mt-5 rounded-xl border border-[#C9D8D1] p-4">
                <summary className="cursor-pointer text-sm font-bold text-[#215E56]">Add budget, bedrooms, parking or a question (optional)</summary>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-semibold">Max monthly rent (CAD)
                  <input className={control} type="number" inputMode="numeric" min="1" placeholder="Optional" value={form.budget} aria-invalid={Boolean(errors.budget)} onChange={(e) => update("budget", e.target.value)} />
                </label>
                <label className="block text-sm font-semibold">Bedrooms
                  <select className={control} value={form.bedrooms} onChange={(e) => update("bedrooms", e.target.value)}>
                    <option value="">Not sure yet</option><option>Studio</option><option>1</option><option>2</option><option>3+</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold md:col-span-2">Parking
                  <select className={control} value={form.parking} onChange={(e) => update("parking", e.target.value)}>
                    <option value="">No preference yet</option><option>Needed</option><option>Not needed</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold md:col-span-2">Anything else Behzad should know?
                  <textarea className={control} rows={3} maxLength={300} value={form.question} onChange={(e) => update("question", e.target.value)} placeholder={guideTopic === "Proof of Funds guide" ? "Example: Would a bank letter work for this listing?" : "A question about your search, timing, or documents"} />
                </label>
                </div>
              </details>
              <p className="mt-5 text-sm leading-6 text-[#17313A]/70">Behzad uses these details to review and reply to your rental request. This does not subscribe you to marketing. Please don&apos;t include ID, bank statements, or credit reports. <a href="/privacy" className="font-semibold underline underline-offset-2">Privacy Policy</a></p>
              <button type="submit" disabled={!mounted || sending} className="mt-5 min-h-14 w-full rounded-2xl bg-[#2F6F6B] px-6 py-4 text-base font-bold text-white hover:bg-[#17313A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F6B] disabled:opacity-60">
                {!mounted ? "Loading..." : sending ? "Sending..." : "Send my rental request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
