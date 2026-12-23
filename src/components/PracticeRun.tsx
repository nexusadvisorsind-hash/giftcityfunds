import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Info, Lock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  COUNTRIES, COUNTRY_ORDER, INCOME_BANDS, SLABS, SURCHARGE, TAX_DISCLAIMER,
  indiaTax, inr, realFundCount, sampleFundsFor, tcsFor, usd,
  type CountryKey, type SampleFund,
} from "@/lib/practice";

const STOPS = ["You", "Fund", "KYC", "Money", "Units", "Hold", "Sell & tax", "Notes"];
const MINUTES_LEFT = [3, 3, 3, 2, 2, 1, 1, 0];
const RATE = 85; // sample rupee rate on the day you buy
const SELL_RATE = 92; // sample rupee rate on the day you sell
const SAMPLE_NAV = 10;

const card = "rounded-[22px] border border-border bg-white p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(11,26,55,0.35)]";
const lab = "block font-body text-sm font-semibold text-primary mb-2";
const help = "mt-1.5 font-body text-xs text-foreground-muted";
const input = "w-full rounded-xl border-[1.5px] border-border bg-white px-3.5 py-3 font-body text-base text-primary focus:border-secondary focus:outline-none focus:ring-4 focus:ring-secondary/15";
const chip = (on: boolean) => `rounded-full border-[1.5px] px-4 py-2.5 font-body text-[15px] font-semibold ${on ? "border-ink bg-ink text-white" : "border-border bg-white text-primary hover:border-ink"}`;
const tile = (on: boolean) => `relative rounded-2xl border-[1.5px] p-4 text-left transition-colors ${on ? "border-secondary bg-[#f3f7ff] ring-[3px] ring-secondary/15" : "border-border bg-white hover:border-ink"}`;
const btnPrimary = "inline-flex items-center justify-center rounded-xl bg-secondary px-6 py-3.5 font-body text-base font-semibold text-white hover:bg-secondary-hover disabled:cursor-not-allowed disabled:opacity-45";
const btnGo = "inline-flex items-center justify-center rounded-xl bg-[#0f7a4a] px-6 py-3.5 font-body text-base font-semibold text-white hover:bg-[#0c6a40] disabled:cursor-not-allowed disabled:opacity-45";
const btnGhost = "inline-flex items-center justify-center rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 font-body text-base font-semibold text-primary hover:border-ink";
const calcRow = "flex justify-between gap-3 border-b border-border py-2.5 font-body text-[15px] last:border-0";
const note = "rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 font-body text-sm leading-relaxed text-[#6b4a0c]";
const info = "rounded-r-xl border-l-4 border-secondary bg-[#f3f7ff] px-4 py-3 font-body text-sm leading-relaxed text-primary";
const sampleTag = "inline-block rounded-lg bg-[#fff4d6] px-2.5 py-1 font-body text-xs font-semibold text-[#7a5200]";

const num = (v: string) => Number(String(v).replace(/[^\d.]/g, "")) || 0;

function Tick({ on }: { on: boolean }) {
  return (
    <span className={`absolute right-3.5 top-3.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 ${on ? "border-secondary bg-secondary" : "border-border"}`} aria-hidden>
      {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
    </span>
  );
}

/** "Try a sample journey": an 8-stop practice of investing in a GIFT City fund, with sample details only. */
const PracticeRun = ({ startAtTax = false, onClose }: { startAtTax?: boolean; onClose?: () => void }) => {
  const [i, setI] = useState(0);
  const [name, setName] = useState("");
  const [country, setCountry] = useState<CountryKey | null>(null);
  const [dir, setDir] = useState<"out" | "in" | null>(null);
  const [cur, setCur] = useState<"inr" | "usd">("usd");
  const [amt, setAmt] = useState(5000);
  const [amtInr, setAmtInr] = useState<number | null>(null);
  const [fund, setFund] = useState<SampleFund | null>(null);
  const [a2, setA2] = useState(false);
  const [other, setOther] = useState(0);
  const [buyRate, setBuyRate] = useState(RATE);
  const [sellRate, setSellRate] = useState(SELL_RATE);
  const [months, setMonths] = useState(30);
  const [sellUsd, setSellUsd] = useState<number | null>(null);
  const [slab, setSlab] = useState(30);
  const [band, setBand] = useState(0);
  const top = useRef<HTMLDivElement>(null);

  const res = country === "india";
  const C = country ? COUNTRIES[country] : null;
  const accent = !country || res ? "#1d4ed8" : "#0d8a7a";

  useEffect(() => {
    if (!startAtTax) return;
    setCountry("india"); setCur("inr"); setDir("out"); setAmt(5000);
    setFund(sampleFundsFor("india", "out", 5000)[0]); setA2(true); setI(6);
  }, [startAtTax]);

  const go = (n: number) => {
    setI(n);
    if (n === 7) trackEvent("practice_complete", { country: country ?? "", dir: dir ?? "" });
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const funds = useMemo(() => (country && dir ? sampleFundsFor(country, dir, amt) : []), [country, dir, amt]);
  const realN = country && dir ? realFundCount(country, dir, amt) : 0;
  const tcs = tcsFor(amt * buyRate, other);
  const tax = indiaTax({ buyUsd: amt, sellUsd: sellUsd ?? amt, buyRate, sellRate, months, slab, band });
  const fundPays = fund?.taxBy === "fund";
  const docList = res
    ? ["Passport", "PAN card", "Address proof (e.g. a utility bill)", "Recent photo"]
    : ["Passport", "Proof of your address abroad", "Recent photo", "Tax Residency Certificate (from your country's tax office)"];
  const yearly = C?.yearly ?? [];

  const notes: [string, string][] = [
    ["Your route", res ? "Resident Indian. Money goes from your Indian bank under LRS; limit USD 250,000 a year." : C ? `Living in ${C.name}. Money goes from your overseas account; no LRS and no TCS.` : ""],
    ["Your sample fund", fund ? `${fund.name}, ${fund.dir.toLowerCase()}, ${usd(amt)}. ${realN} real funds on our list accept you at this amount.` : ""],
    ["KYC", res ? "Passport or PAN, address proof, a photo and a short form saying where you pay tax. Usually 1–5 days." : "Passport, proof of your address abroad, a photo, a short form saying where you pay tax, and a Tax Residency Certificate. Usually 1–5 days."],
    ["Money sent", res ? `${inr(amt * buyRate)} plus TCS ${inr(tcs.tcs)}, credited back in your return. Form A2 at your bank.` : `${usd(amt)} by bank transfer; arrives in 1–3 working days.`],
    ["Units", `${(amt / SAMPLE_NAV).toLocaleString("en-US", { maximumFractionDigits: 2 })} units at a sample NAV of USD ${SAMPLE_NAV.toFixed(2)}.`],
    ["Every year", yearly.join(" ")],
    ["Selling and tax", res ? (fundPays ? "This sample fund pays tax inside the fund; illustrated India tax on redemption: ₹0." : `Illustrated India tax ${inr(tax.total)} on a ${inr(Math.max(0, tax.gain))} gain.`) : C ? `India-side tax follows the fund's published terms. ${C.tax}` : ""],
  ];
  const done = Math.min(i, 7);

  const Notes = () => (
    <div className="rounded-[22px] bg-ink p-6 text-white">
      <div className="flex items-baseline justify-between"><h3 className="font-heading text-lg font-bold">{name ? `${name}'s` : "Your"} journey notes</h3><span className="font-body text-xs text-[#8ea0c6]">{done} of 7</span></div>
      <ol className="relative mt-3 before:absolute before:left-[10px] before:top-2 before:bottom-2 before:w-[3px] before:bg-[#2c3d63]">
        {notes.map(([h, d], k) => (
          <li key={h} className="relative flex gap-3 py-2">
            <span className="mt-0.5 h-[23px] w-[23px] shrink-0 rounded-full border-[3px]" style={{ borderColor: k < done ? accent : "#2c3d63", background: k < done ? accent : "#0b1a37" }} aria-hidden />
            <p className={`font-body text-[13.5px] leading-relaxed ${k < done ? "text-[#c4cee3]" : "text-[#93a3c4]"}`}><b className={`block text-sm ${k < done ? "text-white" : "text-[#b4c1dc]"}`}>{h}</b>{k < done ? d : "Fills in as you go"}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 border-t border-[#2c3d63] pt-3 font-body text-xs text-[#8ea0c6]">Sample details only. Nothing you type in the practice is saved.</p>
    </div>
  );

  const Foot = ({ label = "Continue", disabled = false, green = false, back = true }: { label?: string; disabled?: boolean; green?: boolean; back?: boolean }) => (
    <div className="mt-6 flex items-center justify-between gap-3">
      {back ? <button type="button" className={btnGhost} onClick={() => go(i - 1)}>Back</button> : <span />}
      <button type="button" className={green ? btnGo : btnPrimary} disabled={disabled} onClick={() => go(i + 1)}>{label}</button>
    </div>
  );

  let body: JSX.Element | null = null;

  if (i === 0) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Let's start with you</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Where you live for tax decides how your money reaches the fund and which funds accept you.</p>
      <label className={lab} htmlFor="pr-name">Your first name <span className="font-normal text-foreground-muted">(so your notes are yours)</span></label>
      <input id="pr-name" className={input} autoComplete="given-name" placeholder="e.g. Riya" value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} />
      <p className={`${lab} mt-5`} id="pr-country">Where do you live for tax?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="pr-country">
        {COUNTRY_ORDER.map((k) => (
          <button key={k} type="button" aria-pressed={country === k} className={chip(country === k)} onClick={() => { setCountry(k); setCur(k === "india" ? "inr" : "usd"); setDir(null); setFund(null); setA2(false); }}>
            {COUNTRIES[k].name}{COUNTRIES[k].sub && <span className="font-normal"> · {COUNTRIES[k].sub}</span>}
          </button>
        ))}
      </div>
      {C?.warn && <p className={`${note} mt-4`}>{C.warn}</p>}
      <Foot back={false} disabled={!country} />
    </>
  );

  if (i === 1) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">What would you like to invest in?</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">These sample funds follow the same rules as real GIFT City funds: real-style minimums and the same limits on who can invest.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {([["out", "Markets abroad", "US, global or emerging markets, in dollars"], ["in", "India", "Indian shares, held in dollars"]] as const).map(([k, t, s]) => (
          <button key={k} type="button" aria-pressed={dir === k} className={tile(dir === k)} onClick={() => { setDir(k); setFund(null); }}>
            <Tick on={dir === k} /><b className="block font-heading text-base text-primary">{t}</b><span className="mt-1 block font-body text-[13px] text-foreground-muted">{s}</span>
          </button>
        ))}
      </div>
      {dir && (
        <>
          <div className="mt-6 mb-2 flex items-center justify-between gap-3">
            <label className={`${lab} mb-0`} htmlFor="pr-amt">How much?</label>
            <div className="flex gap-1 rounded-xl bg-muted p-1" role="group" aria-label="Currency">
              {(["inr", "usd"] as const).map((c) => (
                <button key={c} type="button" aria-pressed={cur === c} onClick={() => { setCur(c); setAmtInr(null); }} className={`rounded-lg px-3 py-1.5 font-body text-sm font-semibold ${cur === c ? "bg-white text-primary shadow" : "text-foreground-muted"}`}>{c === "inr" ? "₹ Rupees" : "$ US Dollars"}</button>
              ))}
            </div>
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-body text-sm font-semibold text-foreground-muted">{cur === "inr" ? "₹" : "USD"}</span>
            <input id="pr-amt" inputMode="numeric" className={`${input} pl-14 text-xl font-bold`} value={cur === "inr" ? (amtInr ?? Math.round(amt * buyRate)).toLocaleString("en-IN") : Math.round(amt).toLocaleString("en-US")}
              onChange={(e) => { const v = num(e.target.value); if (cur === "inr") { setAmtInr(v); setAmt(v / buyRate); } else setAmt(v); setFund(null); }} />
          </div>
          <p className={help}>{cur === "inr" ? `≈ ${usd(amt)} at ₹${buyRate} per dollar (sample rate). Funds are bought in US Dollars.` : `≈ ${inr(amt * buyRate)} at ₹${buyRate} per dollar (sample rate).`}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(cur === "inr" ? [50000, 500000, 1000000, 2500000] : [500, 5000, 10000, 25000]).map((v) => {
              const u = cur === "inr" ? v / buyRate : v;
              const l = cur === "inr" ? (v >= 100000 ? `₹${v / 100000} lakh` : `₹${v.toLocaleString("en-IN")}`) : usd(v);
              return <button key={v} type="button" aria-pressed={amt === u} className={chip(amt === u)} onClick={() => { setAmt(u); setAmtInr(cur === "inr" ? v : null); setFund(null); }}>{l}</button>;
            })}
          </div>
          <p className={`${lab} mt-6`}>Pick one sample fund <span className={`${sampleTag} ml-2`}>Sample funds, not real schemes</span></p>
          {funds.length ? (
            <div className="grid gap-2.5">
              {funds.map((f) => (
                <button key={f.name} type="button" aria-pressed={fund?.name === f.name} className={`${tile(fund?.name === f.name)} flex items-center justify-between gap-3 pl-12`} onClick={() => setFund(f)}>
                  <span className={`absolute left-4 top-1/2 flex h-[22px] w-[22px] -translate-y-1/2 items-center justify-center rounded-full border-2 ${fund?.name === f.name ? "border-secondary bg-secondary" : "border-border"}`} aria-hidden>{fund?.name === f.name && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}</span>
                  <span><b className="block font-heading text-[15px] text-primary">{f.name}</b><span className="font-body text-[13px] text-foreground-muted">{f.dir} · tax {f.taxBy === "fund" ? "paid inside the fund" : "paid by you"}</span></span>
                  <span className="whitespace-nowrap rounded-lg bg-muted px-2.5 py-1 font-body text-xs font-semibold text-primary">Min {usd(f.min)}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className={note}>{res && dir === "in" ? "Real retail inbound GIFT City funds don't accept resident Indians, according to their documents. Try markets abroad." : "No sample fund fits this amount. Try a larger amount."}</p>
          )}
          <p className={`${info} mt-4`}>On our fund list, <b>{realN} real retail fund{realN === 1 ? "" : "s"}</b> accept someone like you at {usd(amt)}. <Link to="/gift-city-fund-list" className="font-semibold text-secondary underline">See them</Link></p>
        </>
      )}
      <Foot disabled={!fund} />
    </>
  );

  if (i === 2) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Show who you are (KYC)</h3>
      <p className="mt-2 mb-4 font-body text-[15.5px] text-foreground-muted">KYC means "Know Your Customer". Before you invest, the fund house checks who you are and which country you pay tax in. Each GIFT City fund house does its own check, so your Indian mutual fund KYC usually can't be reused.</p>
      <p className={`${note} flex items-start gap-2`}><Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span><b>Practice only.</b> The details below are made up and locked, so you can't type here. No real ID number is asked for or saved.</span></p>
      <dl className="mt-4 grid gap-3 rounded-2xl border border-dashed border-[#c8d2e4] bg-[#f6f8fc] p-4 sm:grid-cols-2">
        {[
          ["Full name, as on your passport", "Sample Investor"],
          ["Date of birth", "01 Jan 1990"],
          ["Passport number", "X0000000 (sample)"],
          [res ? "PAN (Indian tax number)" : "PAN, only if the fund asks", "XXXXX0000X (sample)"],
          ["Country where you pay tax", C?.name ?? "—"],
          ["US citizen or US tax resident?", country === "us" ? "Yes" : "No"],
        ].map(([l, v]) => (
          <div key={l}>
            <dt className="mb-1 font-body text-xs font-semibold text-foreground-muted">{l}</dt>
            <dd className="flex items-center justify-between gap-2 rounded-xl border-[1.5px] border-border bg-white px-3.5 py-2.5 font-body text-sm text-primary"><span>{v}</span><Lock className="h-3.5 w-3.5 shrink-0 text-foreground-muted" aria-label="Locked sample value" /></dd>
          </div>
        ))}
      </dl>
      <p className={help}>"Country where you pay tax" and "US citizen" come from a short tax form every fund asks for (called FATCA/CRS).</p>
      <p className={`${lab} mt-5`}>Documents <span className="font-normal text-foreground-muted">(sample files already attached for you)</span></p>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {docList.map((d) => (
          <li key={d} className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-[#0f7a4a] bg-[#f1faf5] px-3 py-3 font-body text-sm font-semibold text-[#0f7a4a]">
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-[#0f7a4a]" aria-hidden><Check className="h-3.5 w-3.5 text-white" strokeWidth={3} /></span>
            <span>{d}<span className="block text-xs font-normal text-[#3d6b54]">Sample file attached</span></span>
          </li>
        ))}
      </ul>
      <p className={help}>In real life you upload scans or photos of these on the fund house's website or app. Here nothing is uploaded.</p>
      <Foot green label="Submit practice KYC" />
    </>
  );

  if (i === 3) body = res ? (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Send the money through your bank</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Your bank converts rupees to US Dollars and sends them to the fund's account in GIFT City under the Liberalised Remittance Scheme.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab} htmlFor="pr-br">Rupee rate today</label><input id="pr-br" inputMode="decimal" className={input} value={buyRate} onChange={(e) => setBuyRate(num(e.target.value) || RATE)} /><p className={help}>A sample rate; your bank quotes the real one</p></div>
        <div><label className={lab} htmlFor="pr-ot">Already sent abroad this year</label><input id="pr-ot" inputMode="numeric" className={input} value={other.toLocaleString("en-IN")} onChange={(e) => setOther(num(e.target.value))} /><p className={help}>Fees, travel and gifts all count towards ₹10 lakh</p></div>
      </div>
      <div className="mt-4 rounded-2xl border border-border bg-[#f6f8fc] px-4">
        <div className={calcRow}><span className="text-foreground-muted">{usd(amt)} at ₹{buyRate}</span><b>{inr(amt * buyRate)}</b></div>
        <div className={calcRow}><span className="text-foreground-muted">TCS at 20% on {inr(tcs.over)} above ₹10 lakh</span><b>{inr(tcs.tcs)}</b></div>
        <div className={`${calcRow} text-base font-extrabold text-primary`}><span>Debited from your account</span><span>{inr(amt * buyRate + tcs.tcs)}</span></div>
      </div>
      <p className={`${info} mt-4`}>TCS isn't a cost. It shows in your tax records and is credited against your tax when you file your return.</p>
      <button type="button" aria-pressed={a2} onClick={() => setA2(!a2)} className={`mt-4 flex w-full items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-3 text-left font-body text-sm font-semibold ${a2 ? "border-[#0f7a4a] text-[#0f7a4a]" : "border-border text-primary"}`}>
        <span className={`flex h-[22px] w-[22px] items-center justify-center rounded-md border-2 ${a2 ? "border-[#0f7a4a] bg-[#0f7a4a]" : "border-border"}`} aria-hidden>{a2 && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}</span>Sign Form A2 and the LRS declaration at your bank
      </button>
      <Foot green label="Send practice money" disabled={!a2} />
    </>
  ) : (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Send the money from abroad</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Transfer US Dollars from your overseas bank account to the fund's account in GIFT City. No LRS limit and no TCS.</p>
      <div className="rounded-2xl border border-border bg-[#f6f8fc] px-4">
        <div className={calcRow}><span className="text-foreground-muted">You send</span><b>{usd(amt)} <span className="font-normal text-foreground-muted">≈ {inr(amt * buyRate)}</span></b></div>
        <div className={calcRow}><span className="text-foreground-muted">Your bank's transfer charge</span><b>As your bank sets it</b></div>
        <div className={`${calcRow} text-base font-extrabold text-primary`}><span>Arrives</span><span>1–3 working days</span></div>
      </div>
      <p className={`${info} mt-4`}>Don't invest from a resident savings account in India. If you still have one, convert it to NRO first.</p>
      <Foot green label="Send practice money" />
    </>
  );

  if (i === 4) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Your units are allotted</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Units are allotted at the NAV that applies on the day your money reaches the fund.</p>
      <div className="rounded-2xl border border-border bg-[#f6f8fc] px-4">
        <div className={calcRow}><span className="text-foreground-muted">Money received</span><b>{usd(amt)}</b></div>
        <div className={calcRow}><span className="text-foreground-muted">NAV <span className={sampleTag}>sample</span></span><b>USD {SAMPLE_NAV.toFixed(2)}</b></div>
        <div className={`${calcRow} text-base font-extrabold text-primary`}><span>Units in your account</span><span>{(amt / SAMPLE_NAV).toLocaleString("en-US", { maximumFractionDigits: 2 })}</span></div>
      </div>
      <p className={`${info} mt-4`}>You get a statement and access to the fund house's investor portal, where you see your holding and the real NAV.</p>
      <Foot />
    </>
  );

  if (i === 5) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Hold, track and report every year</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Holding is easy. Reporting is your job, every year you hold the fund.</p>
      <ul className="grid gap-2.5">{yearly.map((t) => <li key={t} className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-[#0f7a4a] px-3 py-3 font-body text-sm font-semibold text-[#0f7a4a]"><Check className="h-4 w-4 shrink-0" aria-hidden />{t}</li>)}</ul>
      <Foot />
    </>
  );

  if (i === 6 && fund && C) body = (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">Sell, and see the tax</h3>
      <p className="mt-2 mb-6 font-body text-[15.5px] text-foreground-muted">Move the values to see how the tax changes. This is an illustration, not a forecast. Using: {C.name}, {fund.name}, {usd(amt)}. <button type="button" className="font-semibold text-secondary underline" onClick={() => go(0)}>Change these</button></p>
      <label className={lab} htmlFor="pr-held">Held for <span className="text-secondary">{months} months</span> <span className={`ml-1 rounded-md px-2 py-0.5 text-xs ${tax.longTerm ? "bg-[#e7f6ee] text-[#0f7a4a]" : "bg-muted text-foreground-muted"}`}>{tax.longTerm ? "long term" : "short term"}</span></label>
      <input id="pr-held" type="range" min={1} max={60} value={months} onChange={(e) => setMonths(+e.target.value)} className="w-full accent-[#1d4ed8]" />
      <div className="flex justify-between font-body text-xs text-foreground-muted"><span>1 month</span><span>Long term after 24 months</span><span>60</span></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label className={lab} htmlFor="pr-sv">Value when you sell (USD)</label><input id="pr-sv" inputMode="numeric" className={input} value={Math.round(sellUsd ?? amt).toLocaleString("en-US")} onChange={(e) => setSellUsd(num(e.target.value))} /><p className={help}>You invested {usd(amt)}</p></div>
        {res && <div><label className={lab} htmlFor="pr-sr">Rupee rate when you sell</label><input id="pr-sr" inputMode="decimal" className={input} value={sellRate} onChange={(e) => setSellRate(num(e.target.value) || SELL_RATE)} /><p className={help}>You bought at ₹{buyRate}</p></div>}
      </div>
      {res ? (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><label className={lab} htmlFor="pr-slab">Your income-tax slab</label><select id="pr-slab" className={input} value={slab} onChange={(e) => setSlab(+e.target.value)}>{SLABS.map((s) => <option key={s} value={s}>{s}%</option>)}</select></div>
            <div><label className={lab} htmlFor="pr-band">Your total income this year</label><select id="pr-band" className={input} value={band} onChange={(e) => setBand(+e.target.value)}>{INCOME_BANDS.map((b, k) => <option key={b} value={k}>{b}</option>)}</select></div>
          </div>
          {fundPays ? (
            <>
              <div className="mt-4 rounded-2xl border border-border bg-[#f6f8fc] px-4">
                <div className={calcRow}><span className="text-foreground-muted">Gain in rupees</span><b>{inr(tax.gain)}</b></div>
                <div className={`${calcRow} text-base font-extrabold text-primary`}><span>Illustrated India tax when you redeem</span><span>₹0</span></div>
              </div>
              <p className={`${info} mt-4`}><b>{fund.name}</b> is a sample fund that pays tax inside the fund. Its NAV is already after that tax, so in this illustration you owe nothing more in India on redemption. Real funds state their treatment in their offer documents.</p>
            </>
          ) : (
            <>
              <div className="mt-4 rounded-2xl border border-border bg-[#f6f8fc] px-4">
                <div className={calcRow}><span className="text-foreground-muted">Sale {usd(sellUsd ?? amt)} × ₹{sellRate}</span><b>{inr(tax.sale)}</b></div>
                <div className={calcRow}><span className="text-foreground-muted">Less cost {usd(amt)} × ₹{buyRate}</span><b>− {inr(tax.cost)}</b></div>
                <div className={calcRow}><span className="text-foreground-muted">Capital gain ({tax.longTerm ? "long term" : "short term"})</span><b>{inr(tax.gain)}</b></div>
                {tax.gain > 0 && (
                  <>
                    <div className={calcRow}><span className="text-foreground-muted">Tax at {tax.longTerm ? "12.5%" : `${slab}% (your slab)`}</span><b>{inr(tax.base)}</b></div>
                    <div className={calcRow}><span className="text-foreground-muted">Surcharge {Math.round(tax.surRate * 100)}%{tax.longTerm && SURCHARGE[band] > 0.15 ? " (capped at 15%)" : ""}</span><b>{inr(tax.sur)}</b></div>
                    <div className={calcRow}><span className="text-foreground-muted">Health and education cess 4%</span><b>{inr(tax.cess)}</b></div>
                  </>
                )}
                <div className={`${calcRow} text-base font-extrabold text-primary`}><span>Illustrated India tax</span><span>{inr(tax.total)}</span></div>
              </div>
              {tax.gain > 0 && (
                <>
                  <div className="mt-3 flex h-3.5 overflow-hidden rounded-full bg-border" aria-hidden><i className="block h-full bg-[#b7791f]" style={{ width: `${(tax.total / tax.gain) * 100}%` }} /><i className="block h-full flex-1 bg-[#0f7a4a]" /></div>
                  <p className="mt-1.5 flex gap-4 font-body text-xs text-foreground-muted"><span>Tax: {Math.round((tax.total / tax.gain) * 100)}% of the gain</span><span>You keep {inr(tax.gain - tax.total)}</span></p>
                </>
              )}
              <p className={`${info} mt-4`}>{fund.name} is a sample fund where the investor pays the tax. Some real GIFT City funds pay tax inside the fund instead; check the offer document.</p>
            </>
          )}
        </>
      ) : (
        <p className={`${info} mt-4`}>India-side tax for non-residents follows each fund's published tax terms. {C.tax}</p>
      )}
      <Foot green label="See my journey notes" />
    </>
  );

  if (i === 7 && C) body = <FinalStep name={name} country={country!} res={res} fundName={fund?.name ?? ""} amt={amt} realN={realN} notes={notes} onRestart={() => { setI(0); setFund(null); setDir(null); setA2(false); setSellUsd(null); }} />;

  return (
    <div ref={top} className="scroll-mt-20" style={{ ["--c" as string]: accent }}>
      <div className="mb-2 flex items-center justify-between gap-4">
        <h2 className="font-heading text-base font-semibold text-foreground-muted">{name ? `${name}'s practice run` : "Practice run"}</h2>
        <span className="font-body text-sm text-foreground-muted">{i < 7 ? `Stop ${i + 1} of 8 · about ${MINUTES_LEFT[i]} min left` : "Done"}{onClose && <button type="button" onClick={onClose} className="ml-4 font-semibold text-secondary underline">Close</button>}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={i} aria-label="Practice run progress"><i className="block h-full rounded-full transition-[width] duration-300" style={{ width: `${(i / 7) * 100}%`, background: accent }} /></div>
      <ol className="mt-4 mb-6 flex flex-wrap gap-2">
        {STOPS.map((s, k) => (
          <li key={s} className={`rounded-full border-[1.5px] px-3.5 py-2 font-body text-[13px] font-semibold ${k < i ? "border-[#b9e3cc] bg-[#e7f6ee] text-[#0f5a37]" : k === i ? "border-transparent text-white" : "border-transparent bg-muted text-foreground-muted"}`} style={k === i ? { background: accent } : undefined} aria-current={k === i ? "step" : undefined}>
            {k < i && "✓ "}{k + 1}. {s}
          </li>
        ))}
      </ol>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,1fr)]">
        <div>
          <div className={card} aria-live="polite">
            <p className="mb-4 flex items-start gap-2 rounded-xl border border-[#f0d9a6] bg-[#fff8e6] px-3.5 py-2.5 font-body text-[13px] leading-snug text-[#6b4a0c]"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span><b>Sample journey, for education only.</b> The funds, numbers and details here are examples. This is not a real investment, an offer or advice.</span></p>
            <p className="mb-1.5 font-body text-[13px] font-semibold" style={{ color: i === 7 ? "#0f7a4a" : accent }}>{i < 7 ? `Stop ${i + 1} · ${STOPS[i]}` : "Practice complete"}</p>
            {body}
            {i >= 6 && <p className="mt-6 border-t border-border pt-4 font-body text-xs leading-relaxed text-foreground-muted"><b>{TAX_DISCLAIMER.split(".")[0]}.</b>{TAX_DISCLAIMER.slice(TAX_DISCLAIMER.indexOf(".") + 1)}</p>}
          </div>
          <details className="mt-4 lg:hidden"><summary className="cursor-pointer rounded-2xl bg-ink px-4 py-3 font-heading text-[15px] font-semibold text-white">Your journey notes · {done} of 7</summary><div className="mt-2"><Notes /></div></details>
        </div>
        <aside className="sticky top-20 hidden lg:block"><Notes /></aside>
      </div>
    </div>
  );
};

function FinalStep({ name, country, res, fundName, amt, realN, notes, onRestart }: { name: string; country: CountryKey; res: boolean; fundName: string; amt: number; realN: number; notes: [string, string][]; onRestart: () => void }) {
  const C = COUNTRIES[country];
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [full, setFull] = useState(name);
  const [dial, setDial] = useState(C.dial);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [mailed, setMailed] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const tel = (dial + phone).replace(/[\s-]/g, "");
    if (full.trim().length < 2) return setErr("Please enter your name.");
    if (!/^\+\d{9,15}$/.test(tel)) return setErr("Please enter your mobile number with the country code.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("Please enter your email, so the journey PDF can reach you.");
    if (!consent) return setErr("Please tick the consent box so we can send your journey.");
    setErr(""); setState("sending");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const message = [`Practice run journey (sent from the home page). Prefers: ${channel === "whatsapp" ? "WhatsApp" : "email"}.`, ...notes.map(([h, d]) => `${h}: ${d}`)].join("\n");
      const { data, error } = await supabase.functions.invoke("submit-contact-form", {
        body: { name: full.trim(), email: email.trim(), phone: tel, whatsapp: channel === "whatsapp" ? tel : "", country: C.name, investorType: res ? "Resident Indian" : "NRI / foreign investor", message, consentResponse: true, consentUpdates: false, consentNoticeVersion: "2026-12-24", source: "practice_run", journey: notes },
      });
      if (error) throw error;
      setMailed(!!data?.mail?.client);
      trackEvent("generate_lead", { form: "practice_run", channel, region: country });
      setState("done");
    } catch (x) {
      console.error(x);
      setState("idle");
      setErr("That didn't go through. Please try again, or message Anup on WhatsApp.");
    }
  }

  const darkInput = "w-full rounded-xl border-0 bg-white px-3.5 py-3 font-body text-base text-primary focus:outline-none focus:ring-4 focus:ring-white/30";
  return (
    <>
      <h3 className="font-heading text-[27px] font-bold leading-tight tracking-tight text-primary">{name ? `${name}, here's` : "Here's"} your GIFT City journey</h3>
      <p className="mt-2 mb-5 font-body text-[15.5px] text-foreground-muted">Everything you just did, in order, ready to keep.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {[["Route", notes[0][1]], ["Fund", `${fundName} (sample), ${usd(amt)}. ${realN} real funds accept you.`], ["Money", notes[3][1]], ["Tax on selling", notes[6][1]]].map(([h, d]) => (
          <div key={h} className="rounded-2xl border border-border bg-white p-4"><h4 className="mb-1 font-heading text-[13px] font-semibold text-secondary">{h}</h4><p className="font-body text-sm leading-relaxed text-primary">{d}</p></div>
        ))}
      </div>
      <div className="mt-5 grid gap-6 rounded-[20px] bg-gradient-to-br from-ink to-[#14284f] p-6 text-white md:grid-cols-[1fr_1.15fr]">
        <div>
          <h4 className="font-heading text-[22px] font-bold leading-tight">Get your full journey on WhatsApp or email</h4>
          <ul className="mt-4 space-y-2.5 font-body text-[14.5px] text-[#dbe3f3]">
            {["Your journey notes as a PDF", `The document checklist for ${res ? "resident Indians" : `NRIs in ${C.name}`}`, `The ${realN} real funds that accept someone like you, with their offer documents`, `A reminder before your ${res ? "Schedule FA and TCS" : "yearly"} filing`].map((t) => <li key={t} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8fb0ff]" aria-hidden />{t}</li>)}
          </ul>
          <p className="mt-4 font-body text-xs text-[#8ea0c6]">Anup Vatyani, AMFI-registered Mutual Fund Distributor, ARN 106715.</p>
        </div>
        {state === "done" ? (
          <div className="self-center rounded-2xl bg-[#e7f6ee] p-5 font-body text-[15px] leading-relaxed text-[#0f5a37]" role="status">
            <p><b>Done, {full.split(" ")[0]}.</b> {mailed ? <>Your journey PDF is on its way to <b>{email.trim()}</b> from info@giftcityfunds.in. Please check your spam folder if you don't see it in a few minutes.</> : <>Anup will send your journey on {channel === "whatsapp" ? "WhatsApp" : "email"} shortly.</>}</p>
            <a href={`https://wa.me/919537533533?text=${encodeURIComponent(`Hi Anup, I'm ${full.trim()}. I just finished the GIFT City practice run. Please send my sample journey on WhatsApp.`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click", { from: "practice_run_done" })} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#15803d] px-4 py-2.5 font-semibold text-white hover:bg-[#166534]">Get it on WhatsApp too</a>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Send my journey by">
              {(["whatsapp", "email"] as const).map((c) => <button key={c} type="button" aria-pressed={channel === c} onClick={() => setChannel(c)} className={`rounded-xl border-[1.5px] py-2.5 font-body text-sm font-semibold ${channel === c ? "border-white bg-white text-ink" : "border-[#3a4c74] text-[#dbe3f3]"}`}>{c === "whatsapp" ? "WhatsApp" : "Email"}</button>)}
            </div>
            <label className="mb-1.5 block font-body text-sm font-semibold text-[#dbe3f3]" htmlFor="pr-full">Full name</label>
            <input id="pr-full" className={`${darkInput} mb-3`} autoComplete="name" value={full} onChange={(e) => setFull(e.target.value)} />
            <label className="mb-1.5 block font-body text-sm font-semibold text-[#dbe3f3]" htmlFor="pr-phone">Mobile number</label>
            <div className="mb-3 grid grid-cols-[88px_1fr] gap-2">
              <input className={darkInput} aria-label="Country code" value={dial} onChange={(e) => setDial(e.target.value)} />
              <input id="pr-phone" className={darkInput} type="tel" autoComplete="tel-national" placeholder="98000 00000" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <label className="mb-1.5 block font-body text-sm font-semibold text-[#dbe3f3]" htmlFor="pr-email">Email</label>
            <input id="pr-email" className={`${darkInput} mb-3`} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label className="mb-3 flex items-start gap-2.5 font-body text-xs leading-relaxed text-[#b8c4dc]">
              <input type="checkbox" className="mt-0.5 h-[18px] w-[18px] shrink-0" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>I consent to GIFT City Funds (Anup Vatyani, ARN 106715) using my name, mobile number and email to send this journey and to contact me about it by phone, WhatsApp or email. I can withdraw consent at any time. <Link to="/privacy-policy" className="text-white underline">Privacy notice</Link></span>
            </label>
            <p className="min-h-[20px] font-body text-sm text-[#ffb4a8]" role="alert">{err}</p>
            <button type="submit" disabled={state === "sending"} className={`${btnGo} w-full py-4 text-[17px]`}>{state === "sending" ? "Sending…" : "Send my journey"}</button>
            <p className="mt-2.5 text-center font-body text-xs text-[#8ea0c6]">We never share or sell your details.</p>
          </form>
        )}
      </div>
      <button type="button" className={`${btnGhost} mt-5`} onClick={onRestart}>Start again</button>
    </>
  );
}

export default PracticeRun;
