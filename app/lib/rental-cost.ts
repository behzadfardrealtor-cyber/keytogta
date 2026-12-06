export const rentalCostFields = [
  { key: "rent", label: "Advertised monthly rent", hint: "Required" },
  { key: "parking", label: "Monthly parking", hint: "Leave blank if included" },
  { key: "bills", label: "Monthly utilities and internet", hint: "Enter only bills you pay separately" },
  { key: "insurance", label: "Monthly tenant insurance", hint: "Use your quote if available" },
  { key: "other", label: "Other monthly costs", hint: "Include storage, laundry or a commute difference" },
  { key: "moving", label: "One-time moving and setup costs", hint: "Exclude prepaid rent and refundable deposits" },
] as const;

export type CostField = (typeof rentalCostFields)[number]["key"];
export type RentalQuote = Record<CostField, string>;

export const emptyQuote: RentalQuote = { rent: "", parking: "", bills: "", insurance: "", other: "", moving: "" };

export const exampleQuotes: [RentalQuote, RentalQuote] = [
  { ...emptyQuote, rent: "2300", parking: "155", bills: "80", moving: "600" },
  { ...emptyQuote, rent: "2425", bills: "55", moving: "800" },
];

type QuoteResult =
  | { errors: Partial<Record<CostField, string>> }
  | { monthly: number; firstYear: number };

export function calculateRentalCost(quote: RentalQuote): QuoteResult {
  const errors: Partial<Record<CostField, string>> = {};
  let monthly = 0;
  let moving = 0;

  for (const { key } of rentalCostFields) {
    const value = quote[key].trim();
    if (!value && key !== "rent") continue;

    // Accept positive CAD amounts with optional thousands grouping; use cents
    // for exact comparison and to keep floating point rounding out of totals.
    const match = /^(\d{1,7}|\d{1,3}(?:,\d{3}){1,2})(?:\.(\d{1,2}))?$/.exec(value);
    const cents = match ? Number(match[1].replaceAll(",", "")) * 100 + Number((match[2] ?? "").padEnd(2, "0")) : -1;
    if (cents < 0 || cents > 100_000_000 || (key === "rent" && cents === 0)) {
      errors[key] = key === "rent"
        ? "Enter rent greater than $0, up to $1,000,000."
        : "Use a CAD amount from $0 to $1,000,000 with at most two decimal places.";
    } else if (key === "moving") {
      moving = cents;
    } else {
      monthly += cents;
    }
  }

  return Object.keys(errors).length ? { errors } : { monthly, firstYear: monthly * 12 + moving };
}
