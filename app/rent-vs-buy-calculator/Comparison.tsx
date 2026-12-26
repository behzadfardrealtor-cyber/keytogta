"use client";

import { useState } from "react";
import { compareHomes, fields, inputs, type Field } from "../lib/own-or-rent";
import { trackEvent } from "../lib/analytics";

const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
const fmt = money.format;
const example = Object.fromEntries(fields.map(k => [k, String(inputs[k][1])])) as Record<Field,string>;

export default function Comparison() {
  const [raw, setRaw] = useState(example);
  const [edited, setEdited] = useState(false);
  const values = {} as Record<Field,number>;
  const errors: Partial<Record<Field,string>> = {};
  for (const key of fields) {
    const [, , min, max] = inputs[key];
    const value = raw[key].trim();
    const whole = key === "years" || key === "amortization";
    const number = Number(value.replaceAll(",", ""));
    if (!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value) ||
      number < min || number > max || (whole && !Number.isInteger(number))) {
      errors[key] = "Enter " + (whole ? "a whole number " : "") + "from " + min + " to " + max + ".";
    }
    values[key] = number;
  }
  const result = Object.keys(errors).length ? null : compareHomes(values);
  const last = result?.timeline.at(-1);
  function field(key: Field) {
    return <label key={key} className="block text-sm font-semibold">
      {inputs[key][0]}
      <input inputMode="decimal" maxLength={16} value={raw[key]} aria-invalid={Boolean(errors[key])}
        className="mt-2 block w-full rounded border border-[#b4c4bb] bg-white px-3 py-3 font-normal tabular-nums"
        onChange={event => {
          if (!edited) trackEvent("rent_buy_started");
          setEdited(true);
          setRaw({...raw,[key]:event.target.value});
        }} />
      {errors[key] && <span className="text-red-800">{errors[key]}</span>}
    </label>;
  }
  return <section data-clarity-mask="true" className="grid items-start gap-6 lg:grid-cols-2">
    <div className="rounded-md border border-[#d9d3c5] bg-white p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-3xl">{edited ? "Your scenario" : "Sample figures"}</h2>
        <button className="min-h-11 cursor-pointer underline" onClick={() => { setRaw(example); setEdited(false); }}>Reset example</button>
      </div>
      <div className="grid items-end gap-4 sm:grid-cols-2">{fields.slice(0,6).map(field)}</div>
      <details className="mt-6 border-t border-[#d9d3c5] pt-4" open>
        <summary className="font-semibold">Taxes, fees and closing costs</summary>
        <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">{fields.slice(6,11).map(field)}</div>
      </details>
      <details className="mt-5 border-t border-[#d9d3c5] pt-4" open>
        <summary className="font-semibold">Future price, rent and savings assumptions</summary>
        <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">{fields.slice(11).map(field)}</div>
      </details>
    </div>
    <div className="rounded-md border-t-4 border-[#cdb27e] bg-[#132f2a] p-6 text-white sm:p-8 lg:sticky lg:top-5">
      {last && result ? <>
        <p className="text-sm text-[#e9cd99]">{edited ? "Your inputs" : "Example"} · CAD · End of year {last.year}</p>
        <h2 className="mt-4 text-4xl" aria-live="polite">{Math.abs(last.difference)<0.5 ? "About even" :
          (last.difference>0?"Buying":"Renting")+" ahead by "+fmt(Math.abs(last.difference))}</h2>
        <p className="mt-3 text-sm leading-6">Estimated wealth after selling and paying off the mortgage, compared with renting and investing the upfront cash. Both sides invest monthly savings.</p>
        <dl className="my-5 text-sm tabular-nums">
          {([["Cash needed to buy",result.cash],["Monthly mortgage",result.payment],["Monthly ownership cost to start",result.monthly],["Monthly rent to start",values.rent],["Mortgage left at sale",last.balance],["Net sale proceeds",last.equity],["Owner proceeds + savings",last.owner],["Renter savings",last.savings]] as const).map(([label,n])=>
            <div key={label} className="flex flex-wrap justify-between gap-2 border-t border-white/20 py-3"><dt>{label}</dt><dd>{fmt(n)}</dd></div>)}
        </dl>
        <details><summary className="font-semibold text-[#e9cd99]">Compare every year</summary>
          <table className="mt-3 w-full text-right text-xs tabular-nums"><thead><tr><th className="text-left">Year</th><th>Renting</th><th>Buying</th></tr></thead>
          <tbody>{result.timeline.map(row=><tr key={row.year}><th className="py-2 text-left">{row.year}</th><td>{fmt(row.savings)}</td><td>{fmt(row.owner)}</td></tr>)}</tbody></table>
        </details>
        <button className="mt-6 min-h-11 cursor-pointer rounded bg-[#f8f6f0] px-5 font-semibold text-[#132f2a]" onClick={()=>{trackEvent("rent_buy_print",{example:!edited});window.print();}}>Print or save as PDF</button>
      </> : <p role="alert">Check the highlighted amounts to see the comparison.</p>}
    </div>
  </section>;
}
