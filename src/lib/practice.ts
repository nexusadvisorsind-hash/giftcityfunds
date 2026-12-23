// Shared data and tax rules for the practice run and the tax estimator.
// Sample funds are hypothetical. Country notes are checked against official
// or two independent sources (PwC Tax Summaries, KPMG, Deloitte, tax authorities), Dec 2026.
import { LOW_MIN } from "@/data/funds";

export type CountryKey =
  | "india" | "uae" | "uk" | "us" | "ca" | "sg" | "au" | "om" | "sa" | "qa" | "kw" | "bh" | "hk" | "de" | "nz" | "other";

export interface Country {
  name: string;
  sub?: string;
  dial: string;
  tax: string;
  warn?: string;
  yearly: string[];
}

export const COUNTRIES: Record<CountryKey, Country> = {
  india: { name: "India", sub: "Resident Indian", dial: "+91", tax: "India taxes your gain in rupees.", yearly: ["Show the holding in Schedule FA of your Indian tax return.", "Keep the fund's statements and your bank's LRS and TCS records."] },
  uae: { name: "UAE", dial: "+971", tax: "The UAE has no personal income tax on individuals.", yearly: ["Keep your UAE Tax Residency Certificate current.", "Watch India's deemed-resident rule, section 6(7) of the Income-tax Act, 2025."] },
  uk: { name: "UK", dial: "+44", tax: "UK capital gains tax is 18% or 24%, after a £3,000 annual exempt amount.", yearly: ["Check whether the fund has UK reporting fund status.", "Report gains in your Self Assessment return."] },
  us: { name: "US", dial: "+1", tax: "The US taxes citizens and residents on worldwide income, and PFIC rules can apply to non-US funds.", warn: "US persons: PFIC rules can make non-US funds costly to hold. Check before choosing any fund; some GIFT City funds do not accept US persons.", yearly: ["FBAR if your foreign accounts exceed USD 10,000 at any time in the year.", "Form 8938 above the IRS threshold.", "PFIC reporting (Form 8621) unless the fund documents say otherwise."] },
  ca: { name: "Canada", dial: "+1", tax: "Canada taxes 50% of a capital gain at your marginal rate.", yearly: ["Form T1135 if your foreign property cost more than CAD 100,000."] },
  sg: { name: "Singapore", dial: "+65", tax: "Singapore does not tax capital gains.", yearly: ["Check how foreign income received through partnerships is treated."] },
  au: { name: "Australia", dial: "+61", tax: "Australia gives a 50% discount on gains on assets held over 12 months; the May 2026 Budget announced a change from 1 July 2027.", yearly: ["Report foreign gains and income in your Australian return."] },
  om: { name: "Oman", dial: "+968", tax: "Oman has announced a 5% personal income tax on income above OMR 42,000 from 1 January 2028; residents are taxed on worldwide income.", yearly: ["Keep records ready for Oman's personal income tax from 2028."] },
  sa: { name: "Saudi Arabia", dial: "+966", tax: "Saudi Arabia has no individual income tax regime for individuals' personal investments.", yearly: ["Keep a Tax Residency Certificate from Saudi Arabia if the fund asks for one."] },
  qa: { name: "Qatar", dial: "+974", tax: "Qatar does not levy personal income tax on individuals outside business income.", yearly: ["Keep a Tax Residency Certificate from Qatar if the fund asks for one."] },
  kw: { name: "Kuwait", dial: "+965", tax: "Kuwait does not levy personal income tax on individuals.", yearly: ["Keep a Tax Residency Certificate from Kuwait if the fund asks for one."] },
  bh: { name: "Bahrain", dial: "+973", tax: "Bahrain has no personal income tax, and does not tax individuals' capital gains.", yearly: ["Keep a Tax Residency Certificate from Bahrain if the fund asks for one."] },
  hk: { name: "Hong Kong", dial: "+852", tax: "Hong Kong does not tax individuals' capital gains or dividends, and taxes only Hong Kong-sourced income.", yearly: ["Keep fund statements in case gains are ever treated as trading profits."] },
  de: { name: "Germany", dial: "+49", tax: "Germany taxes investment income at 25% plus 5.5% solidarity surcharge (26.375%), plus church tax if it applies, after a €1,000 saver's allowance. Funds get partial exemptions and may trigger an advance lump sum (Vorabpauschale).", yearly: ["Report foreign fund income in your German return (Anlage KAP / KAP-INV)."] },
  nz: { name: "New Zealand", dial: "+64", tax: "New Zealand's FIF rules apply if your foreign shares and funds cost more than NZD 50,000 in total, usually taxing 5% of their opening value each year. A bill proposes raising the threshold to NZD 100,000.", yearly: ["Check the NZD 50,000 FIF threshold each income year."] },
  other: { name: "Elsewhere", dial: "+", tax: "Your country may tax the gain; India's tax treaty with it decides relief.", yearly: ["Check your country's rules for reporting foreign funds."] },
};

export const COUNTRY_ORDER: CountryKey[] = ["india", "uae", "uk", "us", "ca", "sg", "au", "om", "sa", "qa", "kw", "bh", "hk", "de", "nz", "other"];

export interface SampleFund {
  name: string;
  dir: "Outbound" | "Inbound";
  min: number;
  residents: boolean;
  nri: boolean;
  excludes: CountryKey[];
  /** Who pays India tax on gains in this sample: the investor, or the fund inside its NAV. */
  taxBy: "you" | "fund";
}

export const SAMPLE_FUNDS: SampleFund[] = [
  { name: "Sample Global Equity Fund", dir: "Outbound", min: 5000, residents: true, nri: true, excludes: [], taxBy: "you" },
  { name: "Sample US Index Fund of Funds", dir: "Outbound", min: 500, residents: true, nri: false, excludes: [], taxBy: "fund" },
  { name: "Sample Emerging Markets Fund", dir: "Outbound", min: 5000, residents: true, nri: false, excludes: [], taxBy: "you" },
  { name: "Sample India Equity Feeder Fund", dir: "Inbound", min: 500, residents: false, nri: true, excludes: ["us"], taxBy: "fund" },
  { name: "Sample India Flexi Cap Feeder Fund", dir: "Inbound", min: 10000, residents: false, nri: true, excludes: [], taxBy: "fund" },
];

const minUsd = (m: string) => {
  const x = m.match(/USD\s?([\d,]+)/);
  return x ? +x[1].replace(/,/g, "") : null;
};

/** How many real retail funds on our list accept this kind of investor at this amount. */
export function realFundCount(country: CountryKey, dir: "out" | "in", amtUsd: number): number {
  const res = country === "india";
  return LOW_MIN.filter((f) => {
    if (res ? !f.residents : !f.nri || (f.excludes ?? []).includes(country as never)) return false;
    if (dir === "out" && f.direction !== "Outbound") return false;
    if (dir === "in" && f.direction !== "Inbound") return false;
    const mn = minUsd(f.minimum);
    return mn === null || amtUsd >= mn;
  }).reduce((t, f) => t + ((f as { count?: number }).count ?? 1), 0);
}

export function sampleFundsFor(country: CountryKey, dir: "out" | "in", amtUsd: number) {
  const res = country === "india";
  return SAMPLE_FUNDS.filter((f) => (res ? f.residents : f.nri && !f.excludes.includes(country)) && f.dir === (dir === "out" ? "Outbound" : "Inbound") && amtUsd >= f.min);
}

/** 20% TCS on the part of the year's LRS remittances above ₹10 lakh (other than education and medical). */
export function tcsFor(inrNow: number, alreadySent: number) {
  const L = 1_000_000;
  const before = Math.max(0, alreadySent);
  const over = Math.max(0, before + inrNow - Math.max(L, before));
  return { over, tcs: 0.2 * over };
}

/** Surcharge by total income band (new regime): up to ₹50 lakh, to ₹1 crore, to ₹2 crore, above. */
export const SURCHARGE = [0, 0.1, 0.15, 0.25];
export const INCOME_BANDS = ["Up to ₹50 lakh", "₹50 lakh to ₹1 crore", "₹1 crore to ₹2 crore", "Above ₹2 crore"];
export const SLABS = [0, 5, 10, 15, 20, 25, 30];

export interface TaxResult {
  cost: number; sale: number; gain: number; longTerm: boolean;
  rate: number; surRate: number; base: number; sur: number; cess: number; total: number;
}

/** India capital gains tax for a resident on units of a GIFT City fund, where the investor pays. */
export function indiaTax(opts: { buyUsd: number; sellUsd: number; buyRate: number; sellRate: number; months: number; slab: number; band: number }): TaxResult {
  const cost = opts.buyUsd * opts.buyRate;
  const sale = opts.sellUsd * opts.sellRate;
  const gain = sale - cost;
  const longTerm = opts.months > 24;
  const rate = longTerm ? 0.125 : opts.slab / 100;
  const surRate = longTerm ? Math.min(SURCHARGE[opts.band], 0.15) : SURCHARGE[opts.band];
  if (gain <= 0) return { cost, sale, gain, longTerm, rate, surRate, base: 0, sur: 0, cess: 0, total: 0 };
  const base = gain * rate;
  const sur = base * surRate;
  const cess = (base + sur) * 0.04;
  return { cost, sale, gain, longTerm, rate, surRate, base, sur, cess, total: base + sur + cess };
}

export const usd = (n: number) => "USD " + Math.round(n).toLocaleString("en-US");
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export const TAX_DISCLAIMER =
  "Illustration only. This tool is provided for general educational purposes. It does not constitute investment, tax or legal advice, nor an offer, solicitation or recommendation in respect of any scheme. Funds shown in the practice run are hypothetical. Tax figures are computed on stated assumptions under the Income-tax Act, 2025 as applicable to tax year 2026-27 (capital gains on units held for more than 24 months at 12.5%; otherwise at the applicable slab rate; surcharge as applicable, capped at 15% on long-term capital gains; health and education cess at 4%; TCS at 20% on LRS remittances above ₹10 lakh in a financial year), and do not account for set-off of losses, other income, deductions, rebates, treaty relief or the scheme's own tax treatment. Actual liability may differ. Please consult a qualified tax professional before acting.";
