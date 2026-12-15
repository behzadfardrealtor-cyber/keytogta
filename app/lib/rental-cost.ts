export const rentalCostFields = [
  { key: "rent", label: "Advertised monthly rent", hint: "Required" },
  { key: "parking", label: "Monthly parking", hint: "Enter only a separate parking fee" },
  { key: "bills", label: "Monthly utilities and internet", hint: "Enter only bills you pay separately" },
  { key: "insurance", label: "Monthly tenant insurance", hint: "Use your quote if available" },
  { key: "other", label: "Other monthly costs", hint: "For example, a separate storage fee" },
  { key: "moving", label: "One-time moving and setup costs", hint: "Exclude prepaid rent and refundable deposits" },
] as const;

export type CostField = (typeof rentalCostFields)[number]["key"];
export type Fee = "parking" | "bills";
export type FeeChoice = "unknown" | "included" | "extra" | "unused";
export type RentalQuote = Record<CostField, string> & { parkingChoice?: FeeChoice; billsChoice?: Exclude<FeeChoice,"unused"> };

export function choiceFor(q: RentalQuote, key: Fee) {
  return (key === "parking" ? q.parkingChoice : q.billsChoice) ?? (q[key].trim() ? "extra" : "unknown");
}
export function amountFor(q: RentalQuote, key: CostField) {
  if (key === "parking" || key === "bills") {
    const choice = choiceFor(q, key);
    if (choice === "included" || choice === "unused") return "0";
    if (choice === "unknown") return "";
  }
  return q[key].trim();
}

export const emptyQuote: RentalQuote = { rent: "", parking: "", bills: "", insurance: "", other: "", moving: "" };

export const exampleQuotes: [RentalQuote, RentalQuote] = [
  { ...emptyQuote, rent: "2300", parking: "155", bills: "80", moving: "600" },
  { ...emptyQuote, rent: "2425", parkingChoice: "included", bills: "55", moving: "800" },
];

type QuoteResult =
  | { errors: Partial<Record<CostField, string>> }
  | { monthly: number; firstYear: number };

export function parseCAD(value: string) {
  const match = /^(\d{1,7}|\d{1,3}(?:,\d{3}){1,2})(?:\.(\d{1,2}))?$/.exec(value.trim().replace(/^\$\s*/, ""));
  return match ? Number(match[1].replaceAll(",", "")) * 100 + Number((match[2] ?? "").padEnd(2, "0")) : -1;
}

export function calculateRentalCost(quote: RentalQuote): QuoteResult {
  const errors: Partial<Record<CostField, string>> = {};
  let monthly = 0;
  let moving = 0;

  for (const { key } of rentalCostFields) {
    const value = amountFor(quote, key);
    if (!value && (key === "parking" || key === "bills") && choiceFor(quote, key) === "extra") {
      errors[key] = "Enter the monthly fee or choose Not sure.";
      continue;
    }
    if (!value && key !== "rent") continue;

    // Accept positive CAD amounts with optional thousands grouping; use cents
    // for exact comparison and to keep floating point rounding out of totals.
    const cents = parseCAD(value);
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


type Total = Extract<QuoteResult, { monthly: number }>;

export function stayComparison(a: Total, b: Total, months: number) {
  if (!Number.isInteger(months) || months < 1 || months > 60) throw new RangeError("Choose 1 to 60 months");
  const setupA = a.firstYear - 12 * a.monthly;
  const setupB = b.firstYear - 12 * b.monthly;
  const totalA = a.monthly * months + setupA;
  const totalB = b.monthly * months + setupB;
  const monthlyGap = a.monthly - b.monthly;
  const extraSetup = monthlyGap > 0 ? setupB - setupA : setupA - setupB;
  // If the totals tie exactly, the first strictly cheaper month is the next one.
  const firstSavingMonth = monthlyGap && extraSetup > 0
    ? Math.floor(extraSetup / Math.abs(monthlyGap)) + 1 : null;
  return { totalA, totalB, firstSavingMonth, lowerMonthly: monthlyGap > 0 ? "B" : "A" };
}

// Cents throughout. Round down a price ceiling so the displayed amount
// never puts the renter over either the comparison total or monthly limit.
export function decisionForRental(
  quote: RentalQuote, months: number, limit: number | null, alternativeTotal?: number,
) {
  const cost = calculateRentalCost(quote);
  if ("errors" in cost || !Number.isInteger(months) || months < 1 || months > 60)
    throw new RangeError("Check the rental and length of stay");
  const rent = parseCAD(quote.rent.trim());
  const setup = cost.firstYear - 12 * cost.monthly;
  const total = cost.monthly * months + setup;
  const extras = cost.monthly - rent;
  const parking = parseCAD(amountFor(quote, "parking") || "0");
  const room = limit === null ? null : limit - cost.monthly;
  const maxRent = limit === null ? null : limit - extras;
  const change = alternativeTotal === undefined ? null : alternativeTotal - total;
  const maxChange = change === null ? null : Math.floor(change / months);
  const rentToMatch = maxChange === null ? null : rent + maxChange;
  const parkingToMatch = maxChange === null ? null : parking + maxChange;
  const missing = rentalCostFields.filter(({key}) =>
    !amountFor(quote, key)
  ).map(({key}) => key);
  return { ...cost, rent, setup, total, extras, room, maxRent, parking, change,
    rentToMatch, parkingToMatch, missing, average: Math.round(total / months) };
}
