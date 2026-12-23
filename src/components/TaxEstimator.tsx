import { useState } from "react";
import { INCOME_BANDS, SLABS, SURCHARGE, TAX_DISCLAIMER, indiaTax, inr, usd } from "@/lib/practice";

const input = "w-full rounded-xl border-[1.5px] border-border bg-white px-3.5 py-3 font-body text-base text-primary focus:border-secondary focus:outline-none focus:ring-4 focus:ring-secondary/15";
const lab = "block font-body text-sm font-semibold text-primary mb-2";
const row = "flex justify-between gap-3 border-b border-border py-2.5 font-body text-[15px] last:border-0";
const num = (v: string) => Number(String(v).replace(/[^\d.]/g, "")) || 0;

/** India capital gains tax on GIFT City fund units for a resident, where the investor pays the tax. */
export const TaxEstimator = () => {
  const [buy, setBuy] = useState(10000);
  const [sell, setSell] = useState(12000);
  const [buyRate, setBuyRate] = useState(85);
  const [sellRate, setSellRate] = useState(92);
  const [months, setMonths] = useState(30);
  const [slab, setSlab] = useState(30);
  const [band, setBand] = useState(0);
  const t = indiaTax({ buyUsd: buy, sellUsd: sell, buyRate, sellRate, months, slab, band });

  return (
    <section id="tax-estimator" aria-labelledby="te-h" className="scroll-mt-24 rounded-[22px] border border-border bg-white p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(11,26,55,0.35)]">
      <h2 id="te-h" className="font-heading text-2xl font-semibold text-primary">Estimate the India tax on selling (resident Indian)</h2>
      <p className="mt-2 font-body text-foreground-muted">For a fund where the investor pays the tax. Change any figure; the sum updates as you type.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div><label className={lab} htmlFor="te-buy">Invested (USD)</label><input id="te-buy" inputMode="numeric" className={input} value={buy.toLocaleString("en-US")} onChange={(e) => setBuy(num(e.target.value))} /></div>
        <div><label className={lab} htmlFor="te-sell">Value when you sell (USD)</label><input id="te-sell" inputMode="numeric" className={input} value={sell.toLocaleString("en-US")} onChange={(e) => setSell(num(e.target.value))} /></div>
        <div><label className={lab} htmlFor="te-br">Rupee rate when you invested</label><input id="te-br" inputMode="decimal" className={input} value={buyRate} onChange={(e) => setBuyRate(num(e.target.value))} /></div>
        <div><label className={lab} htmlFor="te-sr">Rupee rate when you sell</label><input id="te-sr" inputMode="decimal" className={input} value={sellRate} onChange={(e) => setSellRate(num(e.target.value))} /></div>
        <div><label className={lab} htmlFor="te-slab">Your income-tax slab</label><select id="te-slab" className={input} value={slab} onChange={(e) => setSlab(+e.target.value)}>{SLABS.map((s) => <option key={s} value={s}>{s}%</option>)}</select></div>
        <div><label className={lab} htmlFor="te-band">Your total income this year</label><select id="te-band" className={input} value={band} onChange={(e) => setBand(+e.target.value)}>{INCOME_BANDS.map((b, k) => <option key={b} value={k}>{b}</option>)}</select></div>
      </div>
      <label className={`${lab} mt-5`} htmlFor="te-held">Held for <span className="text-secondary">{months} months</span> ({t.longTerm ? "long term" : "short term"})</label>
      <input id="te-held" type="range" min={1} max={60} value={months} onChange={(e) => setMonths(+e.target.value)} className="w-full accent-[#1d4ed8]" />
      <div className="flex justify-between font-body text-xs text-foreground-muted"><span>1 month</span><span>Long term after 24 months</span><span>60</span></div>

      <div className="mt-5 rounded-2xl border border-border bg-[#f6f8fc] px-4" aria-live="polite">
        <div className={row}><span className="text-foreground-muted">Sale {usd(sell)} × ₹{sellRate}</span><b>{inr(t.sale)}</b></div>
        <div className={row}><span className="text-foreground-muted">Less cost {usd(buy)} × ₹{buyRate}</span><b>− {inr(t.cost)}</b></div>
        <div className={row}><span className="text-foreground-muted">Capital gain ({t.longTerm ? "long term" : "short term"})</span><b>{inr(t.gain)}</b></div>
        {t.gain > 0 && (
          <>
            <div className={row}><span className="text-foreground-muted">Tax at {t.longTerm ? "12.5%" : `${slab}% (your slab)`}</span><b>{inr(t.base)}</b></div>
            <div className={row}><span className="text-foreground-muted">Surcharge {Math.round(t.surRate * 100)}%{t.longTerm && SURCHARGE[band] > 0.15 ? " (capped at 15%)" : ""}</span><b>{inr(t.sur)}</b></div>
            <div className={row}><span className="text-foreground-muted">Health and education cess 4%</span><b>{inr(t.cess)}</b></div>
          </>
        )}
        <div className={`${row} text-base font-extrabold text-primary`}><span>Illustrated India tax</span><span>{inr(t.total)}</span></div>
      </div>
      <p className="mt-4 rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 font-body text-sm leading-relaxed text-[#6b4a0c]">
        Some GIFT City outbound funds pay tax inside the fund, so the NAV is already after tax and the investor may owe nothing more in India on redemption. Check the fund's offer document for its own tax treatment.
      </p>
      <p className="mt-5 border-t border-border pt-4 font-body text-xs leading-relaxed text-foreground-muted">{TAX_DISCLAIMER}</p>
    </section>
  );
};
