"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { trackEvent } from "../lib/analytics";
import { calculateRentalCost, emptyQuote, exampleQuotes, rentalCostFields, type RentalQuote } from "../lib/rental-cost";

const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
const format = (cents: number) => money.format(cents / 100);
type Result = ReturnType<typeof calculateRentalCost>;
type Comparison = { a: Result; b?: Result };
const outline = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F6B]";
const button = `inline-flex min-h-12 items-center justify-center rounded-xl px-4 py-2 text-center text-sm font-bold ${outline}`;

function QuoteFields({ letter, quote, result, onChange }: {
  letter: "A" | "B";
  quote: RentalQuote;
  result?: Result;
  onChange: (quote: RentalQuote) => void;
}) {
  const errors = result && "errors" in result ? result.errors : {};
  return (
    <fieldset className="min-w-0 rounded-2xl border border-[#CEDBD5] bg-white px-4 pb-5 pt-2 sm:px-6">
      <legend className="px-2 text-xl font-bold">Rental {letter}</legend>
      <div className="grid gap-4 min-[520px]:grid-cols-2">
        {rentalCostFields.map(({ key, label, hint }) => {
          const id = `quote-${letter}-${key}`;
          const error = errors[key];
          return (
            <div key={key} className="min-w-0">
              <label htmlFor={id} className="text-sm font-semibold">{label}{key === "rent" ? " *" : ""}</label>
              <input
                id={id}
                type="text"
                inputMode="decimal"
                maxLength={14}
                autoComplete="off"
                value={quote[key]}
                required={key === "rent"}
                placeholder={key === "rent" ? "e.g. 2300" : "0"}
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
                onChange={(event) => onChange({ ...quote, [key]: event.target.value })}
                className={`mt-1 min-h-12 w-full rounded-xl border ${error ? "border-red-700" : "border-[#ADBFB7]"} px-3 text-base ${outline}`}
              />
              <p id={`${id}-hint`} className="mt-1 text-xs leading-5 text-[#17313A]/75">{hint}</p>
              {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-800">{error}</p>}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function RentalCostCalculator() {
  const [a, setA] = useState(emptyQuote);
  const [b, setB] = useState(emptyQuote);
  const [compare, setCompare] = useState(false);
  const [result, setResult] = useState<Comparison | null>(null);
  const sentUsage = useRef(new Set<string>());
  const first = result?.a && "monthly" in result.a ? result.a : null;
  const second = result?.b && "monthly" in result.b ? result.b : null;
  const valid = first && (!compare || second);
  const difference = first && second ? Math.abs(first.monthly - second.monthly) : 0;
  const quotes = [{ quote: first, label: "Rental A" }, { quote: second, label: "Rental B" }];

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstQuote = calculateRentalCost(a);
    const secondQuote = compare ? calculateRentalCost(b) : undefined;
    setResult({ a: firstQuote, b: secondQuote });
    const invalid = "errors" in firstQuote ? { errors: firstQuote.errors, letter: "A" }
      : secondQuote && "errors" in secondQuote ? { errors: secondQuote.errors, letter: "B" } : null;
    if (invalid) {
      document.getElementById(`quote-${invalid.letter}-${Object.keys(invalid.errors)[0]}`)?.focus();
      return;
    }
    const mode = compare ? "comparison" : "single_quote";
    if (!sentUsage.current.has(mode)) {
      sentUsage.current.add(mode);
      trackEvent("rental_cost_calculated", { mode });
    }
  }

  return (
    <section aria-labelledby="calculator-heading" id="calculator" className="scroll-mt-6 rounded-[1.75rem] border border-[#CEDBD5] bg-[#E9F1ED] p-4 sm:p-8">
      <h2 id="calculator-heading" className="text-2xl font-black tracking-tight md:text-3xl">Compare the real cost of renting</h2>
      <p className="mt-2 max-w-2xl leading-7">Enter one quote or compare two. Amounts are in CAD. The amounts you enter are calculated in your browser and aren’t sent with website analytics or the inquiry link.</p>
      <form noValidate onSubmit={calculate} className="mt-5 space-y-5" data-clarity-mask="true">
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={compare} className={`${button} border border-[#2F6F6B] bg-white`} onClick={() => { setCompare(!compare); setResult(null); }}>
            {compare ? "Compare one rental" : "Add a second rental"}
          </button>
          <button type="button" className={`${button} border border-[#2F6F6B] bg-white`} onClick={() => { setA(exampleQuotes[0]); setB(exampleQuotes[1]); setCompare(true); setResult(null); }}>Load an example</button>
          <button type="button" className={`${button} underline underline-offset-4`} onClick={() => { setA(emptyQuote); setB(emptyQuote); setCompare(false); setResult(null); }}>Reset</button>
        </div>
        <div className={`grid gap-4 ${compare ? "lg:grid-cols-2" : ""}`}>
          <QuoteFields letter="A" quote={a} result={result?.a} onChange={(next) => { setA(next); setResult(null); }} />
          {compare && <QuoteFields letter="B" quote={b} result={result?.b} onChange={(next) => { setB(next); setResult(null); }} />}
        </div>
        <button type="submit" className={`${button} bg-[#215E56] text-white hover:bg-[#17313A]`}>Calculate rental costs</button>
      </form>
      <div aria-live="polite" aria-atomic="true" data-clarity-mask="true">
        {valid && first && (
          <div className="mt-5 rounded-2xl bg-[#17313A] p-5 text-white sm:p-6">
            <h3 className="text-lg font-bold">Your estimated costs</h3>
            <div className={`mt-3 grid gap-4 ${second ? "sm:grid-cols-2" : ""}`}>
              {quotes.map(({ quote, label }) => {
                if (!quote) return null;
                return (
                  <dl key={label} className="rounded-xl bg-white/10 p-4">
                    <dt className="font-semibold">{label} · monthly total</dt>
                    <dd className="mt-1 text-3xl font-black tabular-nums">{format(quote.monthly)}</dd>
                    <dt className="mt-2 text-sm">First 12 months, including setup</dt>
                    <dd className="font-bold tabular-nums">{format(quote.firstYear)}</dd>
                  </dl>
                );
              })}
            </div>
            {second && (
              <p className="mt-4 font-semibold">
                {difference ? `Rental ${first.monthly < second.monthly ? "A" : "B"} costs ${format(difference)} less per month with these inputs.` : "The monthly totals match with these inputs."}
              </p>
            )}
            <p className="mt-3 text-sm text-white/85">Blank optional amounts count as $0. Confirm any unknown costs before relying on the comparison.</p>
          </div>
        )}
      </div>
      <Link href="/?topic=rental-cost#rental-inquiry" onClick={() => trackEvent("rental_inquiry_cta_click", { source_page: "/gta-rental-cost-calculator", placement: "calculator_end" })} className={`${button} mt-5 border border-[#2F6F6B] bg-white hover:bg-[#F7F7F2]`}>Ask Behzad for rental options →</Link>
    </section>
  );
}
