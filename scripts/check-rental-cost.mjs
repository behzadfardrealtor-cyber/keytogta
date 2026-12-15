// Run with Node 22.18+ (native TypeScript stripping).
import assert from "node:assert/strict";
import { calculateRentalCost as cost, stayComparison, exampleQuotes, emptyQuote, decisionForRental, parseCAD } from "../app/lib/rental-cost.ts";

const [a, b] = exampleQuotes.map(cost);
assert.deepEqual(a, { monthly: 253500, firstYear: 3102000 });
assert.deepEqual(b, { monthly: 248000, firstYear: 3056000 });
for (const months of [1, 3, 4, 6, 12, 24, 60]) {
  const r = stayComparison(a, b, months);
  assert.equal(r.totalA - r.totalB, months * 5500 - 20000);
  assert.equal(r.firstSavingMonth, 4);
  assert.equal(stayComparison(b, a, months).totalA, r.totalB);
}
const quote = (rent, moving = "") => cost({ ...emptyQuote, rent, moving });
const tie = stayComparison(quote("2000","200"), quote("2100"), 2);
assert.equal(tie.totalA, tie.totalB);
assert.equal(tie.firstSavingMonth, 3);
assert.equal(stayComparison(a, a, 1).firstSavingMonth, null);
assert.equal(stayComparison(quote("2100"), quote("2000"), 6).firstSavingMonth, null);
assert.equal(stayComparison(quote("2100"), quote("2100","1"), 6).totalB, 1260100);
assert.equal(cost({ ...exampleQuotes[0], parkingChoice: "included" }).monthly, 238000);
assert.equal(cost({ ...exampleQuotes[0], parkingChoice: "extra" }).monthly, 253500);
assert.equal(parseCAD("2,400.01"), 240001);
for (const bad of ["", "0", "-2", "1,00", "0.001", "NaN", "1e9", "1000000.01"]) assert.ok(quote(bad).errors.rent);
for (const months of [-1, 0, 2.3, 61, NaN]) assert.throws(() => stayComparison(a, b, months), RangeError);

const [qa, qb] = exampleQuotes;
const choice = decisionForRental(qa, 12, 250000, b.firstYear);
assert.equal(choice.maxRent, 226500);
assert.equal(choice.rentToMatch, 226166);
assert.equal(choice.parkingToMatch, 11666);
assert.equal(choice.change, -46000);
assert.equal(choice.room, -3500);
assert.equal(decisionForRental({ ...qa, parkingChoice: "included" }, 12, null, b.firstYear).change, 140000);
assert.deepEqual(decisionForRental(qb, 12, null).missing, ["insurance", "other"]);
assert.equal(decisionForRental({ ...qa, moving: "0" }, 12, null, b.firstYear).change, 14000);
assert.equal(decisionForRental({ ...qa, rent: "0.01" }, 1, 1).maxRent, -23499);
assert.throws(() => decisionForRental(emptyQuote, 12, null));
for (let m = 1; m <= 60; m++) {
  const otherTotal = b.monthly * m + 80000;
  const x = decisionForRental(qa, m, null, otherTotal);
  for (const [field, cents] of [["rent", x.rentToMatch], ["parking", x.parkingToMatch]]) {
    if (cents < 0) continue;
    const at = n => decisionForRental({ ...qa, [field]: (n / 100).toFixed(2) }, m, null).total;
    assert.ok(at(cents) <= otherTotal);
    assert.ok(at(cents + 1) > otherTotal);
  }
}
console.log("Rental comparison and decision checks passed for months 1–60.");

// Unknown, free, and paid fees must remain distinct even after toggling.
for (const choice of ["included","unused","unknown"]) {
  const toggled=decisionForRental({...qa,parkingChoice:choice,parking:"456.78"},12,250000);
  assert.equal(toggled.parking,0);
  assert.equal(toggled.monthly,238000);
  assert.equal(toggled.missing.includes("parking"),choice==="unknown");
}
assert.equal(cost({...qa,billsChoice:"included",bills:"bad"}).monthly,245500);
assert.ok(cost({...qa,billsChoice:"extra",bills:""}).errors.bills);
assert.ok(cost({...qa,parkingChoice:"extra",parking:" "}).errors.parking);
assert.equal(cost({...qa,parkingChoice:"extra",parking:"$155.00"}).monthly,253500);
assert.equal(decisionForRental({...qa,billsChoice:"unknown"},12,null).missing.includes("bills"),true);
assert.equal(decisionForRental({...qa,billsChoice:"included"},12,null).missing.includes("bills"),false);
assert.equal(decisionForRental({...qa,parkingChoice:"extra",parking:"0"},12,null).missing.includes("parking"),false);
assert.equal(parseCAD(" $2,350.70 "),235070);
assert.equal(parseCAD("$2,35.00"),-1);
console.log("Fee states, stale values, blank amounts and CAD parsing passed.");
