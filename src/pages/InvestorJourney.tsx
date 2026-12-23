import { Link } from "react-router-dom";
import { GuidePage, p, a, type Faq } from "@/components/GuidePage";
import { FUND_COUNT, HOUSE_COUNT } from "@/data/funds";

const PATH = "/gift-city-investor-journey";

type Stop = { t: string; d: string; res?: string; nri?: string; facts: [string, string][]; links: [string, string][] };

const STOPS: Stop[] = [
  { t: "Understand what GIFT City is", d: "GIFT City is India's International Financial Services Centre in Gandhinagar, Gujarat. Funds there are regulated by IFSCA and work in US Dollars, which is why both resident Indians and NRIs use it to invest in dollars.", facts: [["Regulator", "IFSCA"], ["Currency", "US Dollar"]], links: [["/what-is-gift-city", "What is GIFT City"], ["/what-is-ifsca", "IFSCA explained"]] },
  { t: "Know your route: resident or NRI", d: "Where you live for tax decides how your money reaches the fund, and which funds will accept you.", res: "Money goes from your Indian bank under LRS, up to USD 250,000 a person each financial year. 20% TCS applies above ₹10 lakh a year and is credited back in your return.", nri: "Money goes from your overseas bank account, with no LRS limit and no TCS. Your country may tax you too.", facts: [["Decides", "Payment route and eligible funds"]], links: [["/gift-city-funds-for-nri", "Rules by country"], ["/gift-city-fund-checklist", "Fund checklist"]] },
  { t: "Choose what to invest in", d: `Retail funds are where most people start: ${FUND_COUNT} funds from ${HOUSE_COUNT} fund houses, with minimums from USD 500. Outbound funds invest abroad; inbound funds invest in India. Each fund says who it accepts. Restricted schemes and AIFs start at USD 150,000, are offered only by private placement, and are listed on our register for reference only.`, facts: [["Retail funds", String(FUND_COUNT)], ["Lowest minimum", "USD 500"]], links: [["/gift-city-fund-list", "All retail funds"], ["/gift-city-aif-list", "AIF register"]] },
  { t: "Check the tax before you invest", d: "India taxes a resident's gain in rupees, so a change in the rupee is part of it. How long you hold, the fund's structure and where you live all change the figure. Some funds pay tax inside the fund instead.", facts: [["Long term after", "24 months"], ["Long-term rate", "12.5% + surcharge and cess"]], links: [["/taxation#tax-estimator", "Tax estimator"], ["/taxation", "Taxation guide"]] },
  { t: "Do the fund house's KYC and forms", d: "Each fund house runs its own KYC; an Indian mutual fund KYC is not automatically accepted. Everyone needs a passport (and PAN where asked), address proof, a photo and a FATCA/CRS form.", res: "Also Form A2 and the LRS declaration, at your bank.", nri: "Also overseas address proof and a Tax Residency Certificate for treaty benefits.", facts: [["Usually takes", "1 to 5 days"]], links: [["/gift-city-document-checklist", "Document checklist"]] },
  { t: "Send US Dollars and receive units", d: "The money goes to the fund's US Dollar account in GIFT City. Units are allotted at the NAV that applies when it arrives.", res: "Your bank converts rupees and sends US Dollars under LRS; TCS shows in your tax records.", nri: "Send from your overseas account. Don't use a resident savings account in India; convert it to NRO first.", facts: [["Transfer arrives", "1 to 3 working days"], ["Start to finish", "Usually 1 to 3 weeks"]], links: [["/how-to-invest", "How to invest"]] },
  { t: "Hold, track and report", d: "You see the holding and its NAV on the fund house's investor portal and statements. Reporting is your job every year you hold the fund.", res: "Show the holding in Schedule FA of your Indian tax return.", nri: "Follow your country's rules, for example FBAR in the US or Form T1135 in Canada.", facts: [["Statements", "From the fund house"]], links: [["/gift-city-funds-for-nri", "Your country page"]] },
  { t: "Sell and get paid", d: "You ask the fund house to redeem. The money is paid in US Dollars to your bank account on record. Tax follows the rules from stop 4.", facts: [["Paid in", "US Dollars"]], links: [["/gift-city-redemption-repatriation", "How redemption works"]] },
];

const faqs: Faq[] = [
  { q: "What are the steps to invest in a GIFT City fund?", a: "Understand what GIFT City is, work out whether you invest as a resident (through LRS) or as an NRI, choose a fund that accepts you, check the tax, complete the fund house's KYC, send US Dollars and receive units. You then hold and report the investment each year, and are paid in US Dollars when you sell." },
  { q: "How long does it take to invest in a GIFT City fund?", a: "Usually one to three weeks: a few days for KYC, one to three working days for the money to arrive, and allotment at the next applicable NAV." },
  { q: "Is the journey different for resident Indians and NRIs?", a: "Yes, at four stops. Residents send money from an Indian bank under LRS with Form A2 and pay TCS above ₹10 lakh a year; NRIs send money from an overseas account with no LRS limit and no TCS. The documents, the funds that accept you and the yearly reporting also differ." },
  { q: "Can I practise the journey without investing?", a: "Yes. The GIFT City practice run lets you pick a sample fund, fill a sample KYC form, send practice money and see an illustration of the tax, with no real money and nothing saved." },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to invest in a GIFT City fund, step by step",
  totalTime: "P21D",
  step: STOPS.map((s, k) => ({ "@type": "HowToStep", position: k + 1, name: s.t, text: [s.d, s.res && `Resident Indians: ${s.res}`, s.nri && `NRIs: ${s.nri}`].filter(Boolean).join(" "), url: `https://giftcityfunds.in${PATH}#stop-${k + 1}` })),
};

const InvestorJourney = () => (
  <GuidePage
    path={PATH}
    headline="Investing Through GIFT City: The Complete Investor Journey, Start to Finish"
    seoTitle="GIFT City Investor Journey: 8 Steps From Start to Exit (2026)"
    description="How investing in a GIFT City fund works, in 8 steps: your route (LRS or NRI), choosing a fund, tax, KYC, sending US Dollars, reporting and selling."
    crumb="Investor Journey"
    datePublished="2026-12-24"
    reviewed="Last reviewed December 2026"
    faqs={faqs}
    sources={["ifsca", "rbiLrs", "incomeTax", "itTaxRates"]}
    extraSchema={[howTo]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> You work out whether you invest as a resident (through LRS) or as an NRI, pick a fund that accepts you, check the tax, complete the fund house's KYC, send US Dollars and receive units. Selling pays you back in US Dollars. It usually takes one to three weeks to get started.
    </p>

    <div className="mt-8 rounded-2xl bg-muted p-5 sm:p-6" aria-label="The route in 8 stops">
      <p className="font-heading font-semibold text-primary">The whole route, in 8 stops</p>
      <ol className="mt-4 grid gap-2 sm:grid-cols-4">
        {STOPS.map((s, k) => (
          <li key={s.t}><a href={`#stop-${k + 1}`} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 font-body text-sm font-semibold text-primary hover:text-secondary"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs text-white ${k === 7 ? "bg-ink" : "bg-secondary"}`}>{k + 1}</span>{s.t.split(":")[0]}</a></li>
        ))}
      </ol>
      <p className="mt-3 font-body text-xs text-foreground-muted">Stops 2, 5, 6 and 7 work differently for resident Indians (blue) and NRIs (green).</p>
    </div>

    <ol className="relative mt-10">
      {STOPS.map((s, k) => (
        <li key={s.t} id={`stop-${k + 1}`} className="relative grid scroll-mt-24 grid-cols-[48px_1fr] gap-4 pb-10 last:pb-0">
          {k < STOPS.length - 1 && <span className="absolute left-[21px] top-12 bottom-0 w-1.5 rounded bg-ink" aria-hidden />}
          <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-ink font-heading font-extrabold ${k === 7 ? "bg-ink text-white" : "bg-white text-primary"}`} aria-hidden>{k + 1}</span>
          <div>
            <h2 className="font-heading font-semibold text-xl text-primary mt-2.5">{s.t}</h2>
            <p className={`${p} mt-2`}>{s.d}</p>
            {(s.res || s.nri) && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {s.res && <div className="rounded-xl border-2 border-secondary p-4"><p className="font-heading font-semibold text-secondary">Resident Indian</p><p className="mt-1 font-body text-sm text-foreground-muted leading-relaxed">{s.res}</p></div>}
                {s.nri && <div className="rounded-xl border-2 border-[#0d8a7a] p-4"><p className="font-heading font-semibold text-[#0b6f62]">NRI or OCI</p><p className="mt-1 font-body text-sm text-foreground-muted leading-relaxed">{s.nri}</p></div>}
              </div>
            )}
            <dl className="mt-4 flex flex-wrap gap-3">{s.facts.map(([l, v]) => <div key={l} className="rounded-xl bg-muted px-3.5 py-2"><dt className="font-body text-xs text-foreground-muted">{l}</dt><dd className="font-heading text-sm font-bold text-primary">{v}</dd></div>)}</dl>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{s.links.map(([to, l]) => <Link key={to} to={to} className={a}>{l}</Link>)}</p>
          </div>
        </li>
      ))}
    </ol>

    <div className="mt-12 rounded-2xl bg-ink p-6 sm:p-8 text-white">
      <h2 className="font-heading font-bold text-2xl">Try it before you do it</h2>
      <p className="mt-2 font-body text-[#c4cee3]">The practice run takes you through all 8 stops with a sample fund and sample details, and shows an illustration of your tax. No real money moves.</p>
      <Link to="/gift-city-practice-run" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 font-body font-semibold text-ink hover:bg-accent">Start the practice run</Link>
    </div>
  </GuidePage>
);

export default InvestorJourney;
