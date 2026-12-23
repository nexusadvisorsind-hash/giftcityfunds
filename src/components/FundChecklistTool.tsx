import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { COUNTRIES, COUNTRY_ORDER, realFundCount, type CountryKey } from "@/lib/practice";

/**
 * "Build your checklist": the visitor gives facts about their situation and gets
 * the questions to check, plus the limits that apply. It never names a fund,
 * scores a fund or says how much to invest: that would be investment advice.
 */
type FundType = { name: string; dir: "out" | "in"; residents: boolean; nri: boolean; what: string; usedFor: string; watch: string; breadth: number };

// General fund types found among the retail GIFT City funds on our list. No scheme is named.
const TYPES: FundType[] = [
  { name: "Index fund of funds", dir: "out", residents: true, nri: false, breadth: 1, what: "Invests through an ETF that tracks a broad index, such as the S&P 500, Nasdaq 100 or MSCI World.", usedFor: "Commonly used for low-cost, broad exposure to a foreign market, where the aim is to follow the market rather than beat it.", watch: "Add the ETF's own cost; check how closely it has tracked its index. A single-country or tech-heavy index is less diversified than a world index." },
  { name: "Multi-asset fund", dir: "out", residents: true, nri: false, breadth: 2, what: "Spreads money across global shares, bonds, commodities and cash, through other funds.", usedFor: "Commonly used where an investor wants one holding with a mix of assets, which generally swings less than an all-equity fund.", watch: "Several layers of underlying funds can add cost; read how the mix is decided and can change." },
  { name: "Actively managed global equity fund", dir: "out", residents: true, nri: true, breadth: 3, what: "A manager picks a portfolio of global companies, often a concentrated one.", usedFor: "Commonly used by investors who want a manager's stock selection rather than an index.", watch: "Higher costs than an index fund; results depend on the manager; exit loads of 1–2% within about two years are common." },
  { name: "Regional or theme fund", dir: "out", residents: true, nri: true, breadth: 4, what: "Focuses on one region or sector, such as China, emerging markets or US technology.", usedFor: "Commonly used as a smaller, targeted part of a wider portfolio rather than on its own.", watch: "More concentrated, so it can rise and fall more sharply than a broad fund; check graded exit loads." },
  { name: "India equity feeder fund", dir: "in", residents: false, nri: true, breadth: 1, what: "Invests in an Indian equity fund or a basket of Indian funds, while you hold US Dollars.", usedFor: "Commonly used by NRIs and foreign investors who want Indian shares without converting into rupees or opening Indian accounts.", watch: "Some focus on mid-sized companies, which swing more; check whether tax is paid inside the fund, and your own country's rules." },
];

const chip = (on: boolean) => `rounded-full border-[1.5px] px-4 py-2 font-body text-sm font-semibold ${on ? "border-ink bg-ink text-white" : "border-border bg-white text-primary hover:border-ink"}`;

export const FundChecklistTool = () => {
  const [country, setCountry] = useState<CountryKey | null>(null);
  const [dir, setDir] = useState<"out" | "in" | null>(null);
  const [need, setNeed] = useState<"lt2" | "2to5" | "gt5" | null>(null);
  const [usPerson, setUsPerson] = useState<"yes" | "no" | null>(null);
  const res = country === "india";
  const ready = country && dir && need && usPerson;

  const types = ready ? TYPES.filter((t) => t.dir === dir && (res ? t.residents : t.nri)).sort((a, b) => a.breadth - b.breadth) : [];
  const horizon = need === "lt2"
    ? "Money you may need within about 2 years: equity funds of any type can fall sharply over short periods, and exit loads may apply. Investors commonly keep such money in lower-risk options, such as fixed deposits (including US Dollar deposits at GIFT City banks), rather than equity funds."
    : need === "2to5"
      ? "A 2 to 5 year horizon: broad funds (index or multi-asset) are generally less concentrated than regional or theme funds. Equity funds are commonly held for 5 years or more, so check how much a fall would matter to you."
      : "A horizon of 5 years or more is the period over which equity funds are commonly held. Broader funds spread risk across more companies and countries; narrower ones concentrate it.";

  const broadest = types[0]?.name.toLowerCase();
  const summary = !ready || !types.length ? "" : need === "lt2"
    ? `In short: for money that may be needed within about two years, people commonly avoid equity funds and use lower-risk options such as deposits. If they do invest, they usually check exit loads first, then total cost and tax.`
    : `In short: people with answers like yours commonly start by reading about the broadest type open to them (${broadest}), compare total cost, tax treatment and exit loads across a few schemes, and keep narrower funds, if any, as a smaller part. Then they read each scheme's offer document before deciding.`;

  const items: [string, string][] = [];
  if (ready) {
    items.push(["Who the fund accepts", res ? "Check that the offer document accepts resident Indians investing under LRS." : `Check that the offer document accepts investors living in ${COUNTRIES[country!].name}; some funds exclude US persons or Canadian residents.`]);
    if (res && dir === "in") items.push(["Inbound funds", "Retail inbound GIFT City funds are for NRIs and foreign investors; their documents don't accept resident Indians."]);
    items.push(["What it really holds", dir === "out" ? "Find the underlying fund or ETF, where it is domiciled and which index or strategy it follows. Two funds tracking the same market through different vehicles can cost different amounts." : "Find which Indian fund or portfolio it feeds into, and whether it holds one fund or several."]);
    items.push(["Total cost, not just the headline fee", "Add the fund's own expense ratio to the underlying fund's, then the currency conversion spread each way. Ask the fund house for the all-in figure in writing."]);
    items.push(["How it is taxed", res ? "Ask whether tax is paid inside the fund (so the NAV is after tax) or by you on redemption: 12.5% after 24 months, your slab rate before." : `India-side tax follows the fund's terms. ${COUNTRIES[country!].tax}`]);
    if (need === "lt2") items.push(["You may need the money within 2 years", "Check the exit load: some GIFT City funds charge 1–2% if you redeem within 24 months, others nothing. Redemption proceeds can take about a week. For residents, gains in this window are short-term and taxed at your slab rate."]);
    if (need === "2to5") items.push(["A 2 to 5 year horizon", "Check the exit load schedule and when it falls to nil, and whether the fund is open-ended with regular dealing days."]);
    if (need === "gt5") items.push(["A long horizon", "Check how the fund house reports to you each year, and that you can keep up your own filing (Schedule FA for residents, your country's forms for NRIs)."]);
    if (usPerson === "yes") items.push(["US person", "PFIC rules can make non-US funds costly; check whether the fund accepts US persons and whether it provides PFIC/QEF information."]);
    items.push(["Minimum and top-ups", `Retail minimums start at USD 500; top-ups vary. On our list, ${realFundCount(country!, dir!, 500_000)} real retail funds accept someone like you.`]);
    items.push(["The currency", "You hold US Dollars. A weaker rupee raises the rupee value; a stronger rupee lowers it."]);
    items.push(["The paperwork", "Read the offer document and the latest factsheet on the fund house's own site, and check the manager on the IFSCA directory."]);
  }

  const limits = ready ? (res
    ? ["LRS: up to USD 250,000 a person each financial year, across all purposes.", "TCS: 20% on LRS remittances above ₹10 lakh in a financial year, credited against your tax.", "Fund minimums: from USD 500 for retail funds; restricted schemes start at USD 150,000."]
    : ["No LRS limit or TCS; money comes from your overseas account.", "Fund minimums: from USD 500 for retail funds; restricted schemes start at USD 150,000.", "Your home country's reporting thresholds (see your country page)."]) : [];

  return (
    <section id="checklist" aria-labelledby="ck-h" className="scroll-mt-24 rounded-[22px] border border-border bg-white p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(11,26,55,0.35)]">
      <h2 id="ck-h" className="font-heading text-2xl font-semibold text-primary">Build your own checklist</h2>
      <p className="mt-2 font-body text-foreground-muted">Four facts about you. You get general information on the fund types open to you, the questions to check and the limits that apply. It does not pick a fund or tell you how much to invest.</p>

      <p className="mt-6 mb-2 font-body text-sm font-semibold text-primary" id="ck-c">1. Where do you live for tax?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ck-c">{COUNTRY_ORDER.map((k) => <button key={k} type="button" aria-pressed={country === k} className={chip(country === k)} onClick={() => setCountry(k)}>{COUNTRIES[k].name}</button>)}</div>
      <p className="mt-5 mb-2 font-body text-sm font-semibold text-primary" id="ck-d">2. What do you want exposure to?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ck-d">{([["out", "Markets abroad"], ["in", "India"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={dir === k} className={chip(dir === k)} onClick={() => setDir(k)}>{l}</button>)}</div>
      <p className="mt-5 mb-2 font-body text-sm font-semibold text-primary" id="ck-n">3. When might you need this money back?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ck-n">{([["lt2", "Within 2 years"], ["2to5", "In 2 to 5 years"], ["gt5", "After 5 years"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={need === k} className={chip(need === k)} onClick={() => setNeed(k)}>{l}</button>)}</div>
      <p className="mt-5 mb-2 font-body text-sm font-semibold text-primary" id="ck-u">4. Are you a US citizen, green-card holder or US tax resident?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="ck-u">{([["no", "No"], ["yes", "Yes"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={usPerson === k} className={chip(usPerson === k)} onClick={() => setUsPerson(k)}>{l}</button>)}</div>

      {ready && (
        <div className="mt-7" aria-live="polite">
          <div className="rounded-2xl border border-[#cddbff] bg-gradient-to-b from-[#f3f7ff] to-white p-5 sm:p-6">
            <h3 className="font-heading text-xl font-semibold text-primary">Fund types to read about first</h3>
            <p className="mt-1 font-body text-sm text-foreground-muted">General information on the kinds of GIFT City fund open to someone with your answers, broadest first. It does not name a fund, rank funds or suggest an amount.</p>
            {types.length ? (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {types.map((t) => (
                  <article key={t.name} className="rounded-xl border border-border bg-white p-4">
                    <h4 className="font-heading text-base font-bold text-primary">{t.name}</h4>
                    <p className="mt-1 font-body text-sm text-foreground-muted">{t.what}</p>
                    <p className="mt-2 font-body text-sm text-primary"><b>Generally used for:</b> <span className="text-foreground-muted">{t.usedFor}</span></p>
                    <p className="mt-1.5 font-body text-sm text-primary"><b>Watch out for:</b> <span className="text-foreground-muted">{t.watch}</span></p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 font-body text-sm text-[#6b4a0c]">{res && dir === "in" ? "Retail inbound GIFT City funds are for NRIs and foreign investors; their documents don't accept resident Indians. Resident Indians invest in Indian shares through regular Indian mutual funds." : "None of the retail fund types on our list is open to someone with these answers. Check with the fund houses, or look at the other direction."}</p>
            )}
            <p className={`mt-4 rounded-r-xl border-l-4 px-4 py-3 font-body text-sm leading-relaxed ${need === "lt2" ? "border-[#b7791f] bg-[#fdf6ea] text-[#6b4a0c]" : "border-secondary bg-white text-primary"}`}>{horizon}{need === "lt2" && <> <Link to="/insights/how-to-open-gift-city-bank-account" className="font-semibold underline">GIFT City bank accounts</Link></>}</p>
            {usPerson === "yes" && <p className="mt-3 rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 font-body text-sm text-[#6b4a0c]">As a US person, PFIC rules can apply to every type above. Check before choosing any non-US fund.</p>}
          </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="font-heading text-lg font-semibold text-primary">Check these before you choose</h3>
            <ol className="mt-3 space-y-3">{items.map(([h, d], k) => (
              <li key={h} className="flex gap-3 rounded-xl border border-border p-3.5"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-xs font-bold text-white">{k + 1}</span><p className="font-body text-sm leading-relaxed text-foreground-muted"><b className="block text-primary">{h}</b>{d}</p></li>
            ))}</ol>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-primary">Limits that apply to you</h3>
            <ul className="mt-3 space-y-2.5">{limits.map((l) => <li key={l} className="flex gap-2.5 rounded-xl bg-muted p-3.5 font-body text-sm text-primary"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f7a4a]" aria-hidden />{l}</li>)}</ul>
            <p className="mt-4 rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 font-body text-sm leading-relaxed text-[#6b4a0c]">How much to invest, and in which fund, depends on your whole financial position. That is personal investment advice, which only a SEBI-registered investment adviser (or an IFSCA-registered one, for GIFT City products) can give.</p>
            <Link to="/gift-city-fund-list" className="mt-4 inline-flex rounded-xl bg-secondary px-5 py-3 font-body text-sm font-semibold text-white hover:bg-secondary-hover">See the funds that accept you</Link>
          </div>
        </div>
        {summary && (
          <div className="mt-6 rounded-2xl bg-ink p-5 sm:p-6 text-white">
            <p className="font-heading text-lg font-semibold">How people in your situation usually choose</p>
            <p className="mt-2 font-body text-[15px] leading-relaxed text-[#dbe3f3]">{summary}</p>
            <p className="mt-3 font-body text-xs text-[#aebbd6]">General information only, not a recommendation of any scheme or amount. Mutual fund investments are subject to market risks; read all scheme-related documents carefully.</p>
          </div>
        )}
        </div>
      )}
    </section>
  );
};
