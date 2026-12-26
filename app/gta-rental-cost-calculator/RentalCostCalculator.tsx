"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { trackEvent } from "../lib/analytics";
import { calculateRentalCost, choiceFor, emptyQuote, exampleQuotes, parseCAD, type CostField, type Fee, type RentalQuote } from "../lib/rental-cost";
import RentalDecision from "./RentalDecision";

const input = "block w-full min-w-0 rounded-xl border border-[#B7CBC3] bg-white py-3 pr-3 pl-8 text-base font-semibold tabular-nums text-[#17313A] focus:outline-2 focus:outline-[#215E56] aria-invalid:border-red-700";
const button = "min-h-11 rounded-xl px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4";
const modes = [["single","One home"],["compare","Compare two"],["stay","Stay or move?"]] as const;
type Mode = typeof modes[number][0];

function Amount({id, label, value, change, error, placeholder = "Optional", required = false}: {
  id: string; label: string; value: string; change: (v: string) => void; error?: string; placeholder?: string; required?: boolean;
}) {
  return <div className="min-w-0">
    <label className="block text-sm font-semibold" htmlFor={id}>{label}</label>
    <div className="relative mt-1">
      <span aria-hidden="true" className="absolute top-3 left-3 text-[#506861]">$</span>
      <input className={input} id={id} inputMode="decimal" maxLength={16} autoComplete="off" value={value}
        required={required} placeholder={placeholder} onChange={e=>change(e.target.value)}
        aria-invalid={!!error} aria-describedby={error ? id+"-error" : undefined} />
    </div>
    {error && <p role="alert" className="mt-1 text-sm text-red-800" id={id+"-error"}>{error}</p>}
  </div>;
}

function Home({q, name, current, letter, change, showErrors}: {
  q: RentalQuote; name: string; current: boolean; letter: string; change: (q: RentalQuote)=>void; showErrors: boolean;
}) {
  const result = calculateRentalCost(q);
  const errors = showErrors && "errors" in result ? result.errors : {};
  function amount(key:CostField, label:string, placeholder?:string) {
    return <Amount id={"quote-"+letter+"-"+key} label={label} value={q[key]} placeholder={placeholder}
      change={v=>change({...q,[key]:v})} required={key==="rent"} error={errors[key]} />;
  }
  function fee(key:Fee, title:string) {
    const picked=choiceFor(q,key);
    const options = [["unknown","Not sure"],["included","Included"],["extra","Extra"],["unused","No need"]] as const;
    return <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{title}</legend>
      <div className="flex flex-wrap gap-1 rounded-xl bg-[#EEF3F0] p-1">
        {options.map(([k,label])=> key==="bills" && k==="unused" ? null :
          <button key={k} type="button" aria-pressed={picked===k}
            className="min-h-11 flex-1 rounded-lg px-1 text-[13px] font-semibold text-[#36564F] hover:bg-white/70 aria-pressed:bg-[#215E56] aria-pressed:text-white"
            onClick={() => change({...q,[key+"Choice"]:k})}>{label}</button>)}
      </div>
      {picked==="extra" && <div className="mt-2">{amount(key,key==="parking"?"Monthly parking fee":"Total you pay separately each month","Amount")}</div>}
    </fieldset>;
  }
  const cost=calculateRentalCost(q);
  return <fieldset className="quote-panel min-w-0 space-y-4 rounded-2xl border border-[#DBE5DF] bg-white p-4 sm:p-5">
    <legend className="sr-only">{name}</legend>
    <div className="flex items-center gap-2 font-bold"><span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[#DCEDE4] text-[#215E56]">{letter}</span>{name}
      {!("errors" in cost) && <span className="quote-sum" aria-label="Monthly subtotal">
        {(cost.monthly/100).toLocaleString("en-CA",{style:"currency",currency:"CAD",minimumFractionDigits:cost.monthly%100?2:0})}/mo
        <small>Costs entered</small>
      </span>}
    </div>
    {amount("rent",current?"Current rent per month":"Monthly rent","e.g. 2,300")}
    {fee("parking","Parking")}
    {fee("bills","Utilities & internet")}
    <p className="text-xs leading-5 text-[#49605B]">If only some bills are included, choose Extra for the rest.</p>
    <details className="border-t border-[#DBE5DF] pt-1">
      <summary className="cursor-pointer py-3 text-sm font-bold text-[#215E56]">{current?"Insurance & other costs":"Moving, insurance & other costs"}{(q.insurance || q.other || (!current && q.moving))?" · added":""}</summary>
      <div className="space-y-3">
        {!current && <>{amount("moving","Moving & setup · once")}<p className="text-xs leading-5">Leave out prepaid rent and refundable deposits.</p></>}
        {amount("insurance","Tenant insurance · monthly")}
        {amount("other","Other monthly fees, e.g. storage")}
      </div>
    </details>
  </fieldset>;
}

export default function RentalCostCalculator({ demo = false }: {demo?:boolean}) {
  const [a,setA]=useState(demo?exampleQuotes[0]:emptyQuote);
  const [b,setB]=useState(demo?exampleQuotes[1]:emptyQuote);
  const [mode,setMode]=useState<Mode>(demo?"compare":"single");
  const [limit,setLimit]=useState(demo?"2500":"");

  const [months,setMonths]=useState(12);
  const [submitted,setSubmitted]=useState(demo);
  const [sample,setSample]=useState(demo);
  const sent=useRef(new Set<Mode>());
  const compare=mode!=="single", staying=mode==="stay";
  const home=staying?{...a,moving:"0"}:a;
  const cap=limit.trim()?parseCAD(limit):null;
  const badCap=cap!==null && (cap<=0 || cap>100_000_000);
  const valid=!badCap && !("errors" in calculateRentalCost(home)) && (!compare || !("errors" in calculateRentalCost(b)));
  function reveal() {
    requestAnimationFrame(()=>{
      const node=document.getElementById("rental-decision");
      node?.focus({preventScroll:true});
      node?.scrollIntoView({block:"start"});
    });
  }
  function load(useSample:boolean) {
    setMonths(12);
    setSample(useSample);setSubmitted(useSample);setLimit(useSample?"2500":"");
    setA(useSample?exampleQuotes[0]:emptyQuote);setB(useSample?exampleQuotes[1]:emptyQuote);
    setMode(useSample?"compare":"single");
    if(useSample) reveal();
  }
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if(!valid) {
      const root=event.currentTarget;
      requestAnimationFrame(()=>{
        const field=root.querySelector<HTMLInputElement>('input[aria-invalid="true"]');
        const group=field?.closest("details");
        if(group) group.open=true;
        field?.focus();
      });
      return;
    }
    reveal();
    if (!sample && !sent.current.has(mode)) {
      sent.current.add(mode);
      trackEvent("rental_cost_calculated",{mode:mode==="single"?"single_quote":staying?"stay_or_move":"comparison"});
    }
  }
  return <section id="calculator" aria-label="Rental cost calculator" className="scroll-mt-4 rounded-[1.7rem] border border-[#CEDBD5] bg-[#E9F1ED] p-3 sm:p-6">
    <form noValidate onSubmit={calculate} data-clarity-mask="true" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-x-2 px-1">
        <h2 className="text-xl font-bold tracking-tight">Compare your rental costs</h2>
        <div className="flex gap-3 text-sm font-semibold text-[#215E56]">
          {!sample && <button type="button" onClick={()=>load(true)} className="min-h-11 underline underline-offset-4">Try an example</button>}
          <button type="button" className="min-h-11 underline underline-offset-4" onClick={()=>load(false)}>{sample?"Clear example":"Reset"}</button>
        </div>
      </div>
      <div role="group" aria-label="What would you like to compare?" className="grid grid-cols-3 gap-1 rounded-2xl border border-[#D4E2DC] bg-white p-1">
        {modes.map(([key,label])=><button type="button" key={key} aria-pressed={mode===key}
          onClick={()=>{setMode(key);setSubmitted(false);}}
          className="mode-choice min-h-12 rounded-xl px-1 py-2 text-[13px] font-bold hover:bg-[#EFF5F2] aria-pressed:bg-[#17313A] aria-pressed:text-white sm:text-base">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={key==="single"?"M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9":key==="compare"?"M3 6h7v15H3zM14 3h7v18h-7zM6 10h1m10-3h1":"M3 7h17l-4-4m5 14H4l4 4"}/>
            </svg>{label}</button>)}
      </div>
      {sample && <p className="rounded-xl bg-[#FFF5DC] px-4 py-2 text-sm text-[#60451B]">Example amounts · Clear the example to start your own estimate.</p>}
      {staying && <p className="px-1 text-sm">Use future costs only. Moving costs already paid for your current home are excluded.</p>}
      <div className={compare?"grid gap-3 md:grid-cols-2":"grid gap-3"}>
        <Home key={"a"+mode} letter="A" name={staying?"Current home":compare?"Rental A":"Your rental"} current={staying} q={a} change={setA} showErrors={submitted}/>
        {compare && <Home key={"b"+mode} letter="B" name={staying?"New home":"Rental B"} current={false} q={b} change={setB} showErrors={submitted}/>}
      </div>
      <div className="grid items-end gap-3 sm:grid-cols-2">
        <Amount id="housing-cap" label="Monthly housing budget (optional)" value={limit} change={setLimit}
          error={badCap?"Enter a positive amount up to $1,000,000 or leave blank.":undefined}/>
        <button type="submit" className={button+" min-h-13 bg-[#215E56] py-3 text-white hover:bg-[#17313A]"}>{compare?"Compare my options":"See my estimate"} →</button>
      </div>
      <p className="text-xs leading-5 text-[#435C56]">CAD · Only rent is required to start. Your budget is for housing bills and rent, after everyday expenses and savings.</p>
    </form>
    {submitted && valid && <RentalDecision months={months} setMonths={setMonths} a={home} b={compare?b:undefined} cap={cap} staying={staying}/>}
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#B3CAC0] pt-4">
      <p className="max-w-md text-sm">Want help checking a listing? Your calculator entries won’t be added to the inquiry.</p>
      <Link href="/?topic=rental-cost#rental-inquiry" onClick={()=>trackEvent("rental_inquiry_cta_click",{source_page:"/gta-rental-cost-calculator",placement:"calculator_end"})}
        className={button+" inline-flex items-center border border-[#215E56] bg-white text-[#215E56]"}>Ask Behzad about a rental →</Link>
    </div>
  </section>;
}
