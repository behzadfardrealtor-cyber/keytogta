import { useState } from "react";
import { amountFor, choiceFor, decisionForRental, parseCAD, stayComparison, type RentalQuote } from "../lib/rental-cost";

const fmt = (n:number) => (n / 100).toLocaleString("en-CA", {
  style:"currency",currency:"CAD", minimumFractionDigits:n%100?2:0, maximumFractionDigits:2,
});
const action = "min-h-11 rounded-xl border border-[#B4CEC4] bg-white px-4 py-2 text-sm font-bold text-[#174B43] hover:bg-[#E9F1ED]";
const labels = {rent:"Rent",parking:"Parking",bills:"Utilities & internet",insurance:"Tenant insurance",other:"Other fees",moving:"Moving & setup"};
type Decision = ReturnType<typeof decisionForRental>;

function lines(q:RentalQuote) {
  return (Object.keys(labels) as (keyof typeof labels)[]).map(k=>{
    const status=k==="parking"||k==="bills"?choiceFor(q,k):"";
    const v=amountFor(q,k);
    return [labels[k],status==="included"?"Included":status==="unused"?"Not needed":v?fmt(parseCAD(v)):"Not entered"];
  });
}
function messageFor(q:RentalQuote) {
  const parking = choiceFor(q,"parking");
  const ask = parking==="unused"?"":parking==="included"?" Could you confirm that parking is included?":
    parking==="extra"?" Is there any flexibility on the parking fee?":" Is parking available and what does it cost?";
  return "Hi, I’m interested in this rental."+ask+" Could you confirm which bills (hydro, heat, water and internet) are included and any other fees in writing? Thanks!";
}
function budget(d:Decision) {
  return d.room===null?"":d.room===0?"At your monthly budget":fmt(Math.abs(d.room))+(d.room>0?" below":" above")+" your monthly budget";
}

export default function RentalDecision({a,b,cap,staying,months,setMonths}:{
  months:number; setMonths:(months:number)=>void;
  a:RentalQuote; b?:RentalQuote; cap:number|null; staying:boolean;
}) {

  const [copied,setCopied]=useState("");
  const base=decisionForRental(a,months,cap);
  const other=b?decisionForRental(b,months,cap,base.total):null;
  const first=other?decisionForRental(a,months,cap,other.total):base;
  const stay=other?stayComparison(first,other,months):null;
  const rows=[{label:staying?"Current home":b?"Rental A":"Your rental",d:first,q:a},
    ...(b && other?[{label:staying?"New home":"Rental B",d:other,q:b}]:[])];
  const gap=first.change??0;
  const period=months===1?"1 month":months+" months";
  const income=(d:Decision)=>fmt(Math.round(d.monthly*12/35)*100);
  const lower=gap>0?0:1;
  const target=staying?1:!other?0:gap===0?(other.parking>first.parking?1:0):1-lower;
  const pending=rows.filter(r=>r.d.missing.includes("parking") || r.d.missing.includes("bills"));
  const missing=rows.filter(r=>r.d.missing.length).map(r=>r.label+": "+r.d.missing.map(k=>labels[k].toLowerCase()).join(", "));
  const partial=missing.length>0;
  const uncertain=pending.length>0;
  const noSetup=other && rows.some(r=>r.d.missing.includes("moving"));
  const headline=!other?fmt(first.monthly)+" / month":
    gap===0?"Same total so far":uncertain||noSetup?fmt(Math.abs(gap))+" apart so far":
    rows[lower].label+" looks "+fmt(Math.abs(gap))+" cheaper";
  const summary=!other ? fmt(first.total)+" over "+period+", including entered setup costs." :
    gap===0?"Compare what’s included before deciding.":
    (uncertain||noSetup?rows[lower].label+" has the lower subtotal. ":"")+
    (first.monthly===other.monthly?"The monthly costs match.":rows[first.monthly<other.monthly?0:1].label+" costs "+fmt(Math.abs(first.monthly-other.monthly))+" less per month before setup.");
  const assumptions="CAD · Monthly amounts held constant. Setup counted once. Unentered costs excluded.";
  const focus=(!staying && pending.length?pending[0]:rows[target]);
  const message=messageFor(focus.q);
  const suggestions:string[]=[];
  const {d,label}=rows[target];
  const switchCost=Math.floor(Math.abs(gap)/months)+1;
  if(uncertain) {
    suggestions.push("You could confirm "+pending.map(r=>r.d.missing.filter(k=>k==="parking"||k==="bills").map(k=>labels[k].toLowerCase()).join(" and ")+" for "+r.label).join("; ")+" before comparing the full cost.");
  }
  if(noSetup && !uncertain) suggestions.push("Moving and setup costs could change this comparison. Add them if known, or enter 0 if there are none.");
  if(!uncertain && !noSetup && stay?.firstSavingMonth && stay.firstSavingMonth<=months)
    suggestions.push(rows[stay.lowerMonthly==="A"?0:1].label+" would first cost less overall in month "+stay.firstSavingMonth+" if these costs stay the same.");
  if(other && gap!==0)
    suggestions.push("An extra "+fmt(switchCost)+" a month on "+rows[lower].label+" alone would flip the result over "+period+".");
  if(!uncertain && !noSetup && d.parking>0) {
    if(other && d.parkingToMatch!==null && d.parkingToMatch>=0 && d.parkingToMatch<d.parking)
      suggestions.push("One option to explore: if "+label+" parking were "+fmt(d.parkingToMatch)+"/month or less at the same rent, its total would be no higher than the other home’s.");
    const delta=(d.change??0)+d.parking*months;
    suggestions.push("If "+label+" included parking at the same rent, "+(other?
      delta===0?"the totals would match.":"it would cost "+fmt(Math.abs(delta))+(delta>0?" less":" more")+" than the other home over "+period+".":
      "the estimated cost would drop by "+fmt(d.parking)+" per month."));
  }
  if(!uncertain && !noSetup && other && d.rentToMatch!==null && d.rentToMatch>0 && d.rentToMatch<d.rent) {
    const ceiling=Math.min(d.rentToMatch,d.maxRent??Infinity);
    if(ceiling>0) suggestions.push("Another scenario: at "+fmt(ceiling)+" monthly rent, "+label+" would "+(cap===null?"":"fit your housing budget and ")+"cost no more than the alternative over "+period+", with other costs unchanged.");
  }
  if(staying && other && first.monthly>other.monthly && !uncertain)
    suggestions.push("Over "+period+", the monthly difference would cover up to "+fmt((first.monthly-other.monthly)*months)+" in moving costs.");
  if(!other && !uncertain && first.maxRent!==null && first.maxRent>0)
    suggestions.push("For your search, you could try a rent filter around "+fmt(first.maxRent)+"/month. That leaves "+fmt(first.extras)+" for the monthly extras entered.");
  if(!suggestions.length) suggestions.push("You could compare the lease terms and check which fees are included before booking a viewing.");
  const download=()=>{
    const text=["KEY TO GTA · "+period,headline,summary,assumptions,
      ...rows.flatMap(r=>["",r.label,...lines(r.q).map(pair=>pair.join(": ")), "Monthly: "+fmt(r.d.monthly),
        "Gross annual income at 35% of pay (recurring costs only, not an approval rule): "+income(r.d),period+": "+fmt(r.d.total),budget(r.d)]),
      ...missing.map(s=>"Not entered — "+s),"","Scenarios, not offer advice:",...suggestions,"",focus.label,message,
      "Planning estimate only. Not a valuation or prediction of approval.","Behzad Fard · Real Estate Agent · Property.ca Inc., Brokerage"].join("\n");
    const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="KeyToGTA-rental-comparison.txt";
    document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  return <section id="rental-decision" tabIndex={-1} data-clarity-mask="true" aria-label="Rental cost results" className="mt-5 scroll-mt-4 space-y-3 [overflow-wrap:anywhere]">
    <div className="rounded-md border border-[#b4cec4] bg-white p-4">
      <label htmlFor="stay-length" className="flex flex-wrap justify-between gap-2 font-semibold">
        How long would you stay? <span>{period}</span>
      </label>
      <input id="stay-length" type="range" min="1" max="60" step="1" value={months}
        aria-valuetext={period} onChange={e=>setMonths(Number(e.target.value))}
        className="my-2 h-8 w-full cursor-pointer accent-[#215E56]" />
      <div className="flex flex-wrap gap-2">
        {[3,6,12,24,36,60].map(n=><button key={n} type="button" aria-pressed={months===n}
          onClick={()=>setMonths(n)} className="min-h-11 rounded border border-[#b4cec4] px-3 text-sm aria-pressed:bg-[#132f2a] aria-pressed:text-white">{n} mo</button>)}
      </div>
      <p className="mt-3 text-sm">Monthly costs stay constant. Moving costs count once. Adjust the slider to test a shorter or longer stay.</p>
      {stay?.firstSavingMonth && !uncertain && !noSetup && stay.firstSavingMonth>months &&
        <p className="mt-3 font-semibold">{rows[stay.lowerMonthly==="A"?0:1].label} would first cost less in month {stay.firstSavingMonth}, beyond this stay.</p>}
    </div>
    <div className="rent-result rounded-3xl bg-[#153941] p-5 text-white sm:p-7">
      <div aria-live="polite" aria-atomic="true">
        <p className="text-xs font-bold uppercase tracking-widest text-[#BDE4D2]">{partial?"Partial estimate":"Your estimate"} · {period}</p>
        <h3 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{headline}</h3>
        <p className="mt-2 text-sm leading-6 text-white/90">{summary}</p>
      </div>
      {partial && <div className="mt-3 rounded-xl bg-[#FFF3D8] px-4 py-3 text-sm text-[#503914]">
        <strong>Not in the estimate</strong>{missing.map(s=><p key={s}>{s}</p>)}
      </div>}
      {!other && <div className="rent-split">
        <div aria-hidden="true"><span style={{width:(100*first.rent/first.monthly)+"%"}}/></div>
        <p>Rent {fmt(first.rent)}</p><p>Monthly extras {fmt(first.extras)}</p>
      </div>}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {rows.map(r=><div key={r.label} className="min-w-0 rounded-2xl bg-white/10 p-4">
          <p className="text-sm font-semibold text-[#C9EBD9]">{r.label}</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <strong className="text-xl tabular-nums">{fmt(r.d.monthly)}/mo</strong>
            <span className="text-sm">{fmt(r.d.total)} over {period}</span>
          </div>
          <div className="income-guide">
            <span>Gross annual income at 35%</span>
            <strong>≈ {income(r.d)}</strong>
            <span>Based on entered monthly costs only</span>
          </div>
          {cap!==null && <p className="mt-1 text-sm">{budget(r.d)}{partial?" so far":""}</p>}
          <details className="mt-1 text-sm"><summary className="cursor-pointer py-2 underline underline-offset-4">Cost breakdown</summary>
            {[...lines(r.q),["Average incl. setup",fmt(r.d.average)+"/mo"],[period,fmt(r.d.total)]].map(([k,v])=>
              <div key={k} className="flex flex-wrap justify-between gap-1 py-1"><span>{k}</span><b>{v}</b></div>)}
          </details>
        </div>)}
      </div>
      <p className="mt-4 text-sm leading-6">If you’re renting alone, this is the pay before tax where monthly housing uses 35% of your income. For a shared budget, use combined pay. Moving costs are separate.</p>
      <details className="text-sm leading-6">
        <summary className="cursor-pointer py-3 underline underline-offset-4">How does this fit my budget?</summary>
        <p>Monthly housing × 12 ÷ 0.35. This <a className="underline" href="https://www.canada.ca/en/financial-consumer-agency/services/renting-first-apartment.html">FCAC budgeting guideline</a> is not a minimum income or an approval test. Check what’s left from take-home pay after bills, debt payments and savings. Missing expenses can raise the estimate.</p>
      </details>
      <p className="mt-4 text-xs leading-5 text-white/85">{assumptions}</p>
    </div>
    <div className="rounded-2xl bg-white p-5">
      <h3 className="text-lg font-bold">{uncertain||noSetup?"What to confirm":"One thing to consider"}</h3>
      <p className="mt-2 leading-6">{suggestions[0]}</p>
      {suggestions.length>1 && <details className="mt-2">
        <summary className="cursor-pointer py-3 font-semibold text-[#215E56]">What could change the result?</summary>
        {suggestions.slice(1).map(s=><p key={s} className="border-t border-[#D7E4DF] py-3 text-sm leading-6">{s}</p>)}
      </details>}
      <p className="mt-2 text-xs leading-5 text-[#49605B]">For planning only. These examples don’t set an offer price, value a property or predict approval.</p>
    </div>
    <details className="rounded-2xl bg-white px-5">
      <summary className="cursor-pointer py-4 font-bold">Question for the listing agent · {focus.label}</summary>
      <p className="mb-3 select-text text-sm leading-6">{message}</p>
      <button type="button" className={action+" mb-3"} onClick={async()=>{
        try{await navigator.clipboard.writeText(message);setCopied(message);}
        catch{setCopied("manual");}
      }}>Copy question</button>
      <p className="pb-3 text-sm" role="status">{copied===message?"Copied. Nothing was sent.":copied==="manual"?"Select the text above to copy it.":"Your budget is left out."}</p>
    </details>
    <div className="flex flex-wrap gap-2">
      <button className={action} type="button" onClick={download}>Save costs (.txt)</button>
      <a className={action+" inline-flex items-center"} href="#calculator">Edit numbers ↑</a>
    </div>
  </section>;
}
