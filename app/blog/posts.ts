type BlogPost = {
  slug: string;
  title: string;
  category: string;
  image: string;
  datePublished: string;
  displayDate: string;
  intro: string;
  sections: string[][];
  source: string;
  url: string;
  tool: string;
  action: string;
  contact: string;
  label: string;
  related?: { href: string; label: string }[];
  timingInquiry?: boolean;
};

export const posts: BlogPost[] = [
  {
    slug: "when-to-start-looking-for-a-rental-toronto",
    title: "When should you start looking for an apartment in Toronto?",
    category: "Renting",
    image: "/gta-editorial-interior.webp",
    datePublished: "2026-12-30",
    displayDate: "30 December 2026",
    intro: "Moving March 1, 2027? Work backwards from your move-in date. Here is a practical six-week Toronto rental search plan, from setting an all-in budget to booking viewings and getting the keys.",
    sections: [
      ["Six weeks before move-in: prepare your search", "For a March 1, 2027 move, use January 18 as a planning checkpoint. Begin monitoring earlier if your area, building, parking or bedroom requirements are specific. A four-to-six-week active search is a useful starting point for many GTA condo rentals, but individual availability and landlord timelines vary. Purpose-built rental buildings may have different booking windows.", "Write down three must-haves and three flexible preferences. For example, a two-bedroom near Line 4 might require parking and in-unit laundry, while a floor or exposure can be flexible. Set a maximum total monthly cost, and decide which commute you can accept."],
      ["Five to four weeks before: book targeted viewings", "Between January 25 and February 1, ask about the earliest and latest acceptable move-in date before visiting. A vacant unit may be offered for an earlier start, while an occupied unit might be advertised well ahead of its availability. Confirm the actual date with the listing representative or building manager.", "Bring the same checklist to every viewing: layout and storage, noise, heat and air conditioning, laundry, natural light, parking and utility inclusions. Compare the full monthly bill, not just the advertised rent. If a move date is fixed, ask whether other suitable units are expected."],
      ["Three weeks before: prepare a decision and moving budget", "On a hypothetical $2,300 monthly rent, budget $4,600 if first and last month's rent are due, plus $350 for moving and $100 for initial setup costs. Total planned cash is $5,050 in this example. Actual deposits, fees and moving costs depend on your agreement and applicable rules. Confirm each charge and who receives it, and leave a cushion for any overlap between homes.", "Have documents ready to share securely with a verified recipient. Review the written agreement, included services and start date before committing. If you already rent, check your current lease and applicable notice requirements before deciding when to leave."],
      ["One week before: confirm the handover", "Confirm the key pickup, elevator booking if needed, insurance and utility start dates. Ask how to document the home's condition at move-in and who to contact about repairs. Keep your signed agreement and receipts accessible.", "If you are still looking, narrow the search to areas and units that can genuinely meet your date, budget and essentials. Contact Behzad with your move-in date, desired areas, bedroom count and parking needs to request current options."],
    ],
    source: "Financial Consumer Agency of Canada · Planning your move worksheet",
    url: "https://www.canada.ca/en/financial-consumer-agency/services/renting-first-apartment/move-expense-worksheet.html",
    tool: "/gta-rental-cost-calculator",
    action: "Compare your full monthly rental costs",
    contact: "/?topic=rental-timing#rental-inquiry",
    label: "Ask Behzad for a rental shortlist",
    timingInquiry: true,
    related: [
      { href: "/rental-documents/checklist-ontario", label: "Prepare your Ontario rental documents" },
      { href: "/rent/north-york", label: "Explore North York rental areas" },
      { href: "/rent/toronto", label: "Compare Toronto neighbourhoods" }
    ],
  },
  {
    slug: "toronto-condo-fees",
    datePublished: "2026-12-25",
    displayDate: "25 December 2026",
    title: "Toronto condo fees: what does the monthly payment cover?",
    category: "Buying",
    image: "/hero-toronto-aerial.jpg",
    intro: "Two condos on the same street can have very different monthly fees. Before ruling out the more expensive one, check which bills you would still pay yourself.",
    sections: [
      ["Put both units on the same footing", "Take two North York listings. Unit A has a $540 monthly fee and the utilities you need cost another $160. Unit B has a $650 fee and the same utilities cost you $30 because more are covered. In this example, B costs $680 a month against A’s $700. That reverses a $110 gap in the advertised fees.", "Use the same household size and season for both utility estimates. Ask for a recent bill with personal details removed. Compare property tax, insurance and mortgage payments separately."],
      ["Read the inclusions line by line", "Start with heat, water, electricity and internet. For a parking space or locker, ask whether it belongs to the unit, whether there is a separate monthly charge and whether the sale includes it. Keep a blank beside any answer you still need.", "Then ask which costs are shared across the building. Concierge staffing, elevators and common amenities can affect the budget, even if you rarely use them."],
      ["What to ask about the status certificate", "Ask your real estate lawyer to review the current status certificate and supporting documents. Discuss the operating budget, reserve fund, any announced fee increases and potential special assessments. A low monthly fee alone tells you little about upcoming repairs.", "For example, a hypothetical $6,000 assessment would equal ten months of a $600 fee. Ask about timing and who would be responsible under the agreement before making a decision."],
      ["Send this question with the listing", "“Can you confirm the monthly common expenses for the unit, parking and locker, which utilities are separately metered, and whether the corporation has announced any increases or assessments?”"],
    ],
    source: "Condominium Authority of Ontario · Fees and finances",
    url: "https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/",
    tool: "/buy#compare", action: "Compare two monthly ownership costs", contact: "/buy#request", label: "Ask about a condo",
  },
  {
    slug: "toronto-condo-parking-rent",
    datePublished: "2026-12-25",
    displayDate: "25 December 2026",
    title: "Is a Toronto condo cheaper with parking included?",
    category: "Renting",
    image: "/north-york.jpg",
    intro: "The rent you see in a listing can change places with the next listing once you add parking. Use this quick calculation before booking both viewings.",
    sections: [
      ["A $125 rent difference near the subway", "Imagine two one-bedroom condos near Finch station. A is $2,300 a month plus $155 for parking and $80 for bills. B is $2,425 with parking included and $55 for bills. That gives you $2,535 for A and $2,480 for B.", "If you need a car, B saves $55 a month. If you can skip parking at A entirely, A costs $2,380 and saves $100 a month. These are sample numbers. Confirm whether parking can actually be dropped."],
      ["What is the most you should pay for the spot?", "Subtract A’s rent and bills from B’s full monthly cost. Here, $2,480 minus $2,300 minus $80 leaves $100. At $100 for parking, the two homes tie on monthly cost. Below that, A costs less each month."],
      ["The answer changes again if you move soon", "Suppose A costs $600 to move into and B costs $800. B needs to recover the extra $200 with savings of $55 a month. After three months A is still $35 cheaper. At four months B is $20 cheaper. After twelve months B saves $460.", "Try the example in the calculator and switch between three, four and twelve months. Replace the sample costs with written quotes before deciding."],
      ["Before you book a viewing", "Ask whether the space is guaranteed for the full lease, whether it is in the same building and who receives payment. Check the clearance if you drive an SUV. For an EV, ask about charger access, billing and any monthly subscription."],
    ],
    source: "Financial Consumer Agency of Canada · Planning your move",
    url: "https://www.canada.ca/en/financial-consumer-agency/services/renting-first-apartment/move-expense-worksheet.html",
    tool: "/gta-rental-cost-calculator#calculator", action: "Compare rent and parking", contact: "/?area=north-york#rental-inquiry", label: "Find a North York rental",
  },
  {
    slug: "selling-toronto-condo-net-proceeds",
    datePublished: "2026-12-25",
    displayDate: "25 December 2026",
    title: "Selling a Toronto condo: how much would you keep?",
    category: "Selling",
    image: "/hero-condo.jpg",
    intro: "Start with the amount you need for your next move. Work back from a possible sale price using an up-to-date mortgage payout and written estimates of your selling costs.",
    sections: [
      ["A worked example at $830,000", "Suppose the sale price is $830,000. Subtract a $480,000 mortgage payout, $33,000 in agreed brokerage fees including tax, $1,900 in legal and discharge costs, and $1,200 in other expenses. That leaves an estimated $313,900 before any further adjustments or taxes.", "These figures illustrate the arithmetic. Brokerage fees are negotiable. Use the amounts in your own agreement and check whether tax is included."],
      ["Compare offers with different closing dates", "A second offer at $850,000 with a $480,000 payout, $34,000 in brokerage costs, $1,900 in legal and discharge costs and $3,000 in other costs leaves $331,100. That is $17,200 more in this example. A different closing date may also change your interest, moving or temporary housing costs."],
      ["Get three numbers in writing", "Ask your lender for a payout estimate on each proposed date and whether it includes any prepayment charge. Ask your brokerage for the fee including applicable tax. Ask your lawyer to flag likely closing adjustments, outstanding balances and discharge costs.", "If the payout already includes a charge, leave it out of the other expenses line. For a condo, ask specifically about prepaid common expenses and any outstanding assessment."],
      ["Planning a purchase at the same time?", "Set aside the cash you need before sale funds arrive. Confirm timing with your lawyer and lender before relying on the proceeds for a purchase deposit or closing."],
    ],
    source: "Financial Consumer Agency of Canada · Selling a home",
    url: "https://www.canada.ca/en/financial-consumer-agency/services/selling-home.html",
    tool: "/sell#compare", action: "Compare two sale offers", contact: "/sell#request", label: "Request a home evaluation",
  },
];
