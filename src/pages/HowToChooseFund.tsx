import { Link } from "react-router-dom";
import { GuidePage, h2, h3, p, a, ul, table, th, td, type Faq } from "@/components/GuidePage";
import { FundChecklistTool } from "@/components/FundChecklistTool";
import { FUND_COUNT, HOUSE_COUNT } from "@/data/funds";

const PATH = "/how-to-choose-a-gift-city-fund";

const faqs: Faq[] = [
  { q: "How do I choose a GIFT City fund?", a: "Start with the funds that accept investors like you, then compare what each one actually holds, its total cost including any underlying fund, how it is taxed (inside the fund or by you), its exit load and redemption time, its minimum, and the currency effect. Read the offer document and the latest factsheet on the fund house's own website before deciding." },
  { q: "What is the total expense ratio of a GIFT City feeder fund?", a: "For a feeder fund or fund of funds, add the GIFT City fund's own expense ratio to the expense ratio of the fund or ETF it invests in. Currency conversion spreads, each way, are a further cost. Ask the fund house for the all-in figure." },
  { q: "Do GIFT City funds have exit loads?", a: "Some do and some don't. Among retail GIFT City funds, exit loads range from nil to about 2% for redemptions within roughly two years, and some use a graded scale. The offer document gives the exact schedule." },
  { q: "Can GIFT City Funds tell me which fund to buy or how much to invest?", a: "No. Choosing a fund or an amount for a person based on their circumstances is investment advice, which needs registration as an investment adviser with SEBI (or with IFSCA for GIFT City products). This site explains how the funds work and what to check; it does not recommend schemes or amounts." },
  { q: "Why do people use GIFT City funds instead of Indian international funds?", a: "Indian mutual funds share an industry-wide limit of USD 7 billion for overseas investment, plus a separate USD 1 billion for overseas ETFs, and many international funds have paused or capped fresh money when the limit was near. GIFT City funds are regulated by IFSCA and are outside that limit." },
  { q: "Is a lower expense ratio always better?", a: "Not on its own. For a passive fund, the lowest total cost with a small gap to its index usually matters most. For any fund, compare the total cost including underlying funds, alongside liquidity, tax treatment and what the fund holds." },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to choose a GIFT City fund: a 10-point checklist",
  step: [
    "Confirm the fund accepts investors like you",
    "Decide which market you want: abroad or India",
    "Find what the fund really holds",
    "Add up the total cost",
    "Check how the fund is taxed",
    "Check exit loads and how fast you get paid",
    "Check the minimum and top-ups",
    "Understand the currency effect",
    "Check the fund house and the documents",
    "Check your home country's rules",
  ].map((name, k) => ({ "@type": "HowToStep", position: k + 1, name, url: `https://giftcityfunds.in${PATH}#step-${k + 1}` })),
};

const Step = ({ n, t, children }: { n: number; t: string; children: React.ReactNode }) => (
  <section id={`step-${n}`} className="scroll-mt-24 border-t border-border pt-8 mt-8 first:border-0 first:pt-0">
    <h3 className="font-heading font-semibold text-xl text-primary flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">{n}</span>{t}</h3>
    <div className="mt-3 space-y-3">{children}</div>
  </section>
);

const HowToChooseFund = () => (
  <GuidePage
    path={PATH}
    headline="How to Choose a GIFT City Fund: A 10-Point Checklist"
    seoTitle="How to Choose a GIFT City Fund: 10-Point Checklist (2026)"
    description="What to check before choosing a GIFT City fund: who it accepts, what it holds, total cost with underlying fees, tax, exit loads, minimums and currency."
    crumb="How to Choose a Fund"
    datePublished="2026-12-24"
    reviewed="Last reviewed December 2026"
    faqs={faqs}
    sources={["ifsca", "ifscaDirectory", "ifscaFmRegs", "rbiLrs", "incomeTax", "sebi", "amfi", "irs8621"]}
    extraSchema={[howTo]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> Start with the funds that accept investors like you. Then compare what each one actually holds, its <strong className="text-primary">total</strong> cost including any underlying fund, whether tax is paid inside the fund or by you, the exit load and how fast you are paid, the minimum, and the currency effect. Read the offer document and latest factsheet on the fund house's own site before you decide.
    </p>
    <p className={`${p} mt-4 rounded-r-xl border-l-4 border-[#b7791f] bg-[#fdf6ea] px-4 py-3 text-sm text-[#6b4a0c]`}>
      This guide explains what to check. It does not recommend a fund or an amount: that is personal investment advice, which needs registration as an investment adviser with SEBI, or with IFSCA for GIFT City products.
    </p>

    <div className="mt-8"><FundChecklistTool /></div>

    <h2 className={h2}>Why choosing a GIFT City fund is different</h2>
    <p className={p}>
      GIFT City funds are regulated by IFSCA, not SEBI, and are in US Dollars. Many are feeder funds or funds of funds that invest through another fund or ETF, so the costs, the tax and the paperwork work differently from an Indian mutual fund. There are {FUND_COUNT} retail funds from {HOUSE_COUNT} fund houses on our <Link to="/gift-city-fund-list" className={a}>fund list</Link>, with minimums from USD 500.
    </p>
    <p className={`${p} mt-3`}>
      One reason they exist: Indian mutual funds share an industry-wide limit of USD 7 billion for overseas investment, plus USD 1 billion for overseas ETFs, and several international funds have paused or capped fresh money as that limit filled. GIFT City funds sit outside it.
    </p>

    <h2 className={h2}>The 10-point checklist</h2>

    <Step n={1} t="Confirm the fund accepts investors like you">
      <p className={p}>Each offer document says who can invest. Some outbound funds take only resident Indians under LRS; retail inbound funds are for NRIs and foreign investors; some exclude US persons or Canadian residents. A fund you can't buy isn't a choice.</p>
    </Step>
    <Step n={2} t="Decide which market you want: abroad or India">
      <p className={p}><strong className="text-primary">Outbound</strong> funds invest abroad (US, global, emerging markets). <strong className="text-primary">Inbound</strong> funds invest in India while you hold US Dollars. The direction decides the risks you take on and, for residents, the tax.</p>
    </Step>
    <Step n={3} t="Find what the fund really holds">
      <p className={p}>Name the underlying fund or ETF, where it is domiciled and the index or strategy it follows. A passive index fund of funds and a concentrated actively managed portfolio can both say "global equity" and behave very differently. Two funds tracking the same market through different vehicles can also cost different amounts.</p>
    </Step>
    <Step n={4} t="Add up the total cost">
      <p className={p}>The headline expense ratio is only the GIFT City layer. For a feeder fund or fund of funds, add the underlying fund's own expense ratio. Then add the currency conversion spread, which you pay on the way in and again on the way out.</p>
      <div tabIndex={0} role="region" aria-label="Cost layers table, scroll sideways to see more" className="overflow-x-auto">
        <table className={table}><caption className="sr-only">Cost layers in a GIFT City fund</caption>
          <thead><tr><th className={th}>Cost layer</th><th className={th}>Where it sits</th><th className={th}>Where to find it</th></tr></thead>
          <tbody>
            <tr><td className={td}>The GIFT City fund's expense ratio</td><td className={td}>Inside the NAV</td><td className={td}>Offer document, factsheet</td></tr>
            <tr><td className={td}>The underlying fund or ETF's expense ratio</td><td className={td}>Inside the underlying fund's NAV</td><td className={td}>The underlying fund's factsheet</td></tr>
            <tr><td className={td}>Fund operating costs (custody, audit, trustee)</td><td className={td}>Usually in the expense ratio</td><td className={td}>Offer document</td></tr>
            <tr><td className={td}>Exit load</td><td className={td}>Charged on early redemption</td><td className={td}>Offer document</td></tr>
            <tr><td className={td}>Currency conversion and bank charges</td><td className={td}>At your bank, each way</td><td className={td}>Your bank</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>A lower expense ratio isn't automatically better. For a passive fund, the lowest total cost with a small gap to its index usually matters most; for any fund, weigh cost alongside liquidity, tax and what it holds.</p>
    </Step>
    <Step n={5} t="Check how the fund is taxed">
      <p className={p}>Some GIFT City funds pay tax inside the fund, so the NAV is already after tax and a resident may owe nothing more in India on redemption. Others leave the tax to you: for a resident, 12.5% on gains after 24 months, or your slab rate before that, plus surcharge and cess. NRIs follow the fund's terms and their own country's rules. See <Link to="/taxation#tax-estimator" className={a}>the tax estimator</Link>.</p>
    </Step>
    <Step n={6} t="Check exit loads and how fast you get paid">
      <p className={p}>Among retail GIFT City funds, exit loads range from nil to about 2% for redemptions within roughly two years, and some are graded. Redemption proceeds in US Dollars can take about a week. Restricted schemes and AIFs can have lock-ins of years. Match the fund to when you might need the money.</p>
    </Step>
    <Step n={7} t="Check the minimum and top-ups">
      <p className={p}>Retail minimums start at USD 500; on our list the highest is USD 10,000, and top-up sizes differ. Restricted schemes start at USD 150,000 and are offered only by private placement. Residents also need room within the LRS limit of USD 250,000 a year.</p>
    </Step>
    <Step n={8} t="Understand the currency effect">
      <p className={p}>You hold US Dollars. If the rupee weakens, the rupee value of your investment rises; if it strengthens, it falls, even when the fund's own assets did well. For residents, India taxes the gain in rupees, so the currency move is part of the taxable gain.</p>
    </Step>
    <Step n={9} t="Check the fund house and the documents">
      <p className={p}>Check the Fund Management Entity on the <a href="https://www.ifsca.gov.in/" target="_blank" rel="noopener noreferrer" className={a}>IFSCA</a> directory, and read the offer document and the latest factsheet on the fund house's own site. For performance, look at the factsheet against the fund's benchmark over several years, after costs; past performance may or may not be sustained in future. See <Link to="/gift-city-funds-returns" className={a}>how to check returns</Link>.</p>
    </Step>
    <Step n={10} t="Check your home country's rules">
      <p className={p}>US persons should check PFIC rules before choosing any non-US fund; UK residents should check reporting fund status; Canadians should check offshore fund rules and Form T1135. See <Link to="/gift-city-funds-for-nri" className={a}>rules by country</Link>.</p>
    </Step>

    <h2 className={h2}>Mistakes to avoid</h2>
    <ul className={ul}>
      <li>Comparing only the headline expense ratio of a feeder fund with an Indian index fund's.</li>
      <li>Choosing on last year's return alone.</li>
      <li>Forgetting the exit load when you may need the money within two years.</li>
      <li>Missing that a fund doesn't accept your country of residence.</li>
      <li>Forgetting other LRS remittances in the year, which count towards the ₹10 lakh TCS threshold.</li>
    </ul>

    <h3 className={h3}>Want help with the paperwork?</h3>
    <p className={p}>Once you have chosen, Anup Vatyani (AMFI-registered Mutual Fund Distributor, ARN 106715) can help with the fund house's forms and process. You can also <Link to="/gift-city-practice-run" className={a}>try the whole journey first</Link> with sample details.</p>
  </GuidePage>
);

export default HowToChooseFund;
