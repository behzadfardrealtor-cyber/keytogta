export const inputs = {
  rent: ["Monthly rent including bills and parking ($)", 2600, 1, 100000],
  price: ["Purchase price ($)", 650000, 1, 100000000],
  down: ["Down payment (%)", 20, 20, 100],
  interest: ["Mortgage rate (%)", 4.5, 0, 25],
  amortization: ["Amortization (years)", 25, 1, 40],
  years: ["Time in the home (years)", 5, 1, 30],
  tax: ["Annual property tax ($)", 3600, 0, 1000000],
  fees: ["Monthly condo fees ($)", 550, 0, 100000],
  upkeep: ["Monthly bills, insurance and upkeep ($)", 200, 0, 100000],
  closing: ["Purchase costs including land transfer tax ($)", 18000, 0, 5000000],
  selling: ["Selling costs (% of sale price)", 5, 0, 25],
  appreciation: ["Annual home value change (%)", 2, -20, 20],
  increase: ["Annual change in rent and bills (%)", 2, -20, 20],
  yield: ["Annual after-tax savings return (%)", 3, 0, 20],
} as const;

export type Field = keyof typeof inputs;
export const fields = Object.keys(inputs) as Field[];

export function compareHomes(values: Record<Field, number>) {
  const {price, down, interest, amortization, years, fees, upkeep, tax, closing} = values;
  const cash = price * down / 100 + closing;
  const rate = Math.expm1(Math.log1p(interest / 200) / 6);
  const term = amortization * 12;
  let balance = price * (1 - down / 100);
  const payment = rate === 0 ? balance / term :
    balance * rate / -Math.expm1(-term * Math.log1p(rate));
  const carrying = fees + upkeep + tax / 12;
  const growth = (1 + values.yield / 100) ** (1 / 12);
  let savings = cash;
  let ownerSavings = 0;
  const timeline = [];
  for (let year = 1; year <= years; year++) {
    const rent = values.rent * (1 + values.increase / 100) ** (year - 1);
    for (let month = 1; month <= 12; month++) {
      const index = (year - 1) * 12 + month;
      const outlay = carrying + (index <= term ? payment : 0);
      balance = index >= term ? 0 : Math.max(0, balance * (1 + rate) - payment);
      savings = savings * growth + Math.max(0, outlay - rent);
      ownerSavings = ownerSavings * growth + Math.max(0, rent - outlay);
    }
    const sale = price * (1 + values.appreciation / 100) ** year;
    const equity = sale * (1 - values.selling / 100) - balance;
    const owner = equity + ownerSavings;
    timeline.push({year, sale, balance, equity, owner, savings, difference: owner - savings});
  }
  return {cash, payment, monthly: payment + carrying, timeline};
}
