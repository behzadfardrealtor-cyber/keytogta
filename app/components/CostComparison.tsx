"use client";

import { useState } from "react";
import { trackEvent } from "../lib/analytics";

const money = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 2,
});
const monthly = [
  "Mortgage payment",
  "Annual property tax",
  "Condo fees",
  "Insurance",
  "Utilities & upkeep",
];
const selling = [
  "Sale price",
  "Mortgage payout",
  "Brokerage fees incl. tax",
  "Legal & discharge costs",
  "Other costs or penalties",
];

export default function CostComparison({ buy }: { buy: boolean }) {
  const examples = buy
    ? [
        ["3200", "3600", "590", "55", "100"],
        ["3450", "4200", "250", "70", "145"],
      ]
    : [
        ["830000", "480000", "33000", "1900", "1200"],
        ["850000", "480000", "34000", "1900", "3000"],
      ];
  const [values, setValues] = useState(examples);
  const [edited, setEdited] = useState(false);
  const totals = values.map((column) => {
    if (
      column.some((x) => !x || !Number.isFinite(+x) || +x < 0 || +x > 999999999)
    )
      return null;
    const [first, tax, ...rest] = column.map(Number);
    const other = rest.reduce((a, b) => a + b, 0);
    return (
      Math.round(100 * (buy ? first + tax / 12 + other : first - tax - other)) /
      100
    );
  });
  const [a, b] = totals;
  return (
    <section
      id="compare"
      className="scroll-mt-4 rounded-2xl bg-[#17313A] p-5 text-white md:p-8"
      data-clarity-mask="true"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-[#addfcd]">
        {edited ? "Your figures" : "Illustrative example"} · CAD
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight">
        {buy ? "Compare monthly ownership costs" : "Compare net sale proceeds"}
      </h2>
      <p className="my-4 max-w-2xl text-sm leading-6 text-white/85">
        {buy
          ? "Enter monthly amounts except for the full year’s property tax. We divide the tax by 12. Use a mortgage payment from your lender that excludes property tax. Include only expenses outside your condo fees."
          : "Enter two possible sale prices and subtract your quoted costs. Include each expense once. Figures are examples only. Fees depend on your agreement."}{" "}
        These figures are excluded from your inquiry.
      </p>
      <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 text-sm sm:gap-4">
        <span>Cost</span>
        <strong>{buy ? "Home" : "Offer"} A</strong>
        <strong>{buy ? "Home" : "Offer"} B</strong>
        {(buy ? monthly : selling).map((name, i) => (
          <div key={name} className="contents">
            <span>{name}</span>
            {values.map((column, j) => (
              <input
                key={j}
                aria-label={name + " " + (j ? "B" : "A")}
                type="number"
                step="0.01"
                min="0"
                max="999999999"
                inputMode="decimal"
                className="min-h-11 min-w-0 rounded-md bg-white px-1.5 text-base text-[#17313A] sm:px-3"
                value={column[i]}
                onChange={(e) => {
                  if (!edited)
                    trackEvent("comparison_start", {
                      tool: buy ? "ownership" : "proceeds",
                    });
                  setEdited(true);
                  setValues(
                    values.map((col, k) =>
                      j === k
                        ? col.map((v, row) => (row === i ? e.target.value : v))
                        : col,
                    ),
                  );
                }}
              />
            ))}
          </div>
        ))}
        <strong>{buy ? "Monthly total" : "Net proceeds"}</strong>
        {totals.map((v, i) => (
          <strong className="break-all text-[#bcecd9] sm:text-lg" key={i}>
            {v === null ? "—" : money.format(v)}
          </strong>
        ))}
      </div>
      <p
        className="mt-5 border-t border-white/25 pt-4 text-base font-semibold"
        aria-live="polite"
      >
        {a === null || b === null
          ? "Fill every field with an amount from 0 to 999,999,999. Enter 0 for costs that do not apply."
          : a === b
            ? "The totals are equal."
            : buy
              ? `Home ${a < b ? "A" : "B"} costs ${money.format(Math.abs(a - b))} less per month.`
              : `Offer ${a > b ? "A" : "B"} leaves ${money.format(Math.abs(a - b))} more after the entered costs.`}
      </p>
      <p className="mt-2 text-xs leading-5 text-white/80">
        {buy
          ? "Excludes down payment and one-time closing costs. This does not assess mortgage eligibility."
          : "Excludes any taxes or adjustments you have not entered. Confirm the final statement with your lawyer."}
      </p>
      <button
        type="button"
        onClick={() => {
          setValues(examples);
          setEdited(false);
        }}
        className="mt-3 min-h-11 cursor-pointer text-sm underline underline-offset-4"
      >
        Restore example
      </button>
    </section>
  );
}
