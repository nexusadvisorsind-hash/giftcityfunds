import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { OfficialSources } from "@/components/OfficialSources";
import { PageFaqs, type PageFaq } from "@/components/PageFaqs";
import { AuthorByline } from "@/components/AuthorByline";
import { TaxEstimator } from "@/components/TaxEstimator";
const PAGE_FAQS: PageFaq[] = [
  { q: "How is the tax on a GIFT City fund worked out for a resident Indian?", a: "Where the investor pays the tax, India taxes the gain in rupees: the sale value at the rupee rate on the day you sell, less the cost at the rupee rate on the day you invested. Units held for more than 24 months are taxed at 12.5% plus surcharge (capped at 15%) and 4% cess; units held for 24 months or less are taxed at your slab rate. Some GIFT City funds pay tax inside the fund instead, so check the offer document." },
  { q: "Is TCS an extra tax on a GIFT City investment?", a: "No. Tax collected at source of 20% applies to the part of your LRS remittances in a financial year above ₹10 lakh (for purposes other than education and medical treatment). It is an advance tax, shown in your tax records and credited against your tax when you file your return." },
  { q: "What is the GIFT City tax holiday?", a: "From tax year 2026-27, IFSC units can claim a 100% deduction of eligible business income for any 20 consecutive years out of 25 under section 147 of the Income-tax Act, 2025; offshore banking units get 20 consecutive years. Before the Finance Act, 2026 it was 10 years out of 15 under Section 80LA of the 1961 Act. It benefits businesses and funds set up in GIFT IFSC, not individual investors directly." },
  { q: "What is the GIFT City sunset clause?", a: "It is the deadline by which a unit or fund must start operations in GIFT IFSC, or relocate there, to claim certain tax concessions. Budget 2025 extended these dates, including for the specified-fund exemption and tax-neutral fund relocation, to 31 March 2030. The date applies to the fund or unit starting operations, not to when you invest." },
  { q: "What is the corporate tax rate in GIFT City?", a: "IFSC units pay normal Indian corporate tax on income not covered by the tax holiday, with Minimum Alternate Tax at a reduced 9% where MAT applies. Units that opt for the new tax regime do not pay MAT." },
  { q: "Is there an income tax exemption in GIFT City?", a: "There are targeted exemptions: a tax holiday for IFSC units, the specified-fund exemption (Schedule VI of the Income-tax Act, 2025, formerly Section 10(4D)), and capital gains exemptions for non-residents on specified securities traded on IFSC exchanges. India's tax treaties (DTAA) also apply." },
  { q: "What are the GST rules in GIFT City?", a: "GIFT IFSC sits in a Special Economic Zone. GST is not charged on specified services received in, within or from the IFSC, which keeps costs down for IFSC units." },
  { q: "What is GIFT City taxation for NRIs?", a: "NRIs are taxed in India only on income that India can tax, and many GIFT City products are designed so that non-residents bear little or no Indian tax. NRIs are also taxed in their country of residence; see the rules by country." },
  { q: "What are the GIFT City tax benefits?", a: "GIFT IFSC offers tax concessions mainly at the level of the fund and IFSC units, such as the specified-fund exemption (formerly Section 10(4D), now Schedule VI of the Income-tax Act, 2025) and deductions for IFSC units. Whether you pay less tax as an investor depends on the fund's structure and your residence." },
  { q: "What are the GIFT City tax benefits for NRIs?", a: "For NRIs, the main practical benefits are investing in US Dollars without LRS or TCS and the fund-level concessions above. NRIs are also taxed in their country of residence, so the overall outcome depends on that country's rules and the tax treaty." },
  { q: "How are GIFT City mutual funds taxed for resident Indians?", a: "Resident Indians are taxed on their worldwide income, so gains and income from GIFT City funds are taxable in India according to the fund's structure, and the holding must be shown in Schedule FA. A chartered accountant should confirm the treatment for a specific fund." },
  { q: "What is Section 10(4D) for GIFT City funds?", a: "Section 10(4D) of the Income-tax Act, 1961 exempted certain income of specified funds located in an IFSC, subject to conditions. From 1 April 2026 the Income-tax Act, 2025 replaced the 1961 Act, and the same exemption now sits in Schedule VI of the new Act. It applies to the fund, not automatically to every investor." },
  { q: "Is there capital gains tax on GIFT City funds?", a: "Capital gains can arise at the fund level or for you, depending on the structure, and rates follow Indian law and the law where you live. Check the fund's tax note and take advice before investing." },
];


const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Regulation and Taxation of GIFT City Funds",
  "author": { "@type": "Person", "name": "Anup Vatyani", "url": "https://giftcityfunds.in/about" },
  "publisher": { "@type": "Organization", "name": "GIFT City Funds" },
  "mainEntityOfPage": "https://giftcityfunds.in/taxation",
  "dateModified": "2026-12-24",
};

const rows = [
  ["Capital gains — equity-oriented mutual fund units", "Exempt"],
  ["Capital gains — listed equity", "Taxed at fund level: ~20% short-term / ~12.5% long-term*"],
  ["Interest income", "~10%*"],
  ["Dividend income", "~10%*"],
  ["GST on management/performance fees", "Not applicable"],
];

const Taxation = () => (
  <>
    <SEO
      title="GIFT City Funds Taxation 2026: Tax Rules, Sunset Clause & LRS"
      description="How GIFT City funds are taxed, with a tax estimator and worked example: 12.5% after 24 months, TCS on LRS, the 2030 sunset clause and NRI tax by country."
      canonical="https://giftcityfunds.in/taxation"
      schema={articleSchema}
      breadcrumbs={[
        { name: "GIFT City Funds", url: "https://giftcityfunds.in/" },
        { name: "Taxation", url: "https://giftcityfunds.in/taxation" },
      ]}
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      <Breadcrumbs items={[{ name: "GIFT City Funds", url: "/" }, { name: "Taxation", url: "/taxation" }]} />
      <h1 className="font-heading font-bold text-3xl md:text-4xl text-primary mt-6 mb-2">GIFT City Funds Taxation: Tax Rules and Sunset Clause</h1>
      <AuthorByline dateText="Last updated 24 December 2026" />

      <p className="font-body text-foreground-muted mb-8 leading-relaxed">
        <strong className="text-primary">The short answer.</strong> How a GIFT City fund is taxed depends on two things: the fund's structure and where you live. The main concession sits at the level of the fund: certain income of specified IFSC funds is exempt, subject to conditions, under Schedule VI of the Income-tax Act, 2025 (Section 10(4D) of the 1961 Act until 31 March 2026). NRIs may also be taxed in their country of residence. Resident Indians investing under LRS pay 20% TCS above ₹10 lakh a year, claimed back in their tax return. Source: <a href="https://www.incometaxindia.gov.in/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Income Tax Department</a>.
       The <a href="#sunset-clause" className="text-secondary hover:underline">GIFT City sunset clause</a> (31 March 2030) is the deadline for funds to start operations in GIFT IFSC to get these concessions; it is not a deadline for investors.
      </p>

      <section aria-labelledby="cases-h" className="mb-10">
        <h2 id="cases-h" className="font-heading font-semibold text-2xl text-primary mb-4">Pick your case</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Resident Indian", d: "You invest through LRS. Gains are taxed in India in rupees. 20% TCS applies above ₹10 lakh a year and is credited back in your return. Show the holding in Schedule FA.", to: "#tax-estimator", l: "Estimate my tax" },
            { t: "NRI or OCI", d: "You invest in US Dollars, with no LRS limit and no TCS. India-side tax depends on the fund's own tax terms; your country of residence may tax you too, and a tax treaty decides credit.", to: "/gift-city-funds-for-nri", l: "Rules by country" },
            { t: "Foreign investor", d: "Mostly inbound funds. India-side tax follows the fund's terms and the treaty with your country. Keep a Tax Residency Certificate ready for onboarding.", to: "/gift-city-funds-for-nri", l: "Rules by country" },
          ].map((c) => (
            <div key={c.t} className="flex flex-col rounded-2xl border border-border border-t-4 border-t-secondary bg-white p-5">
              <h3 className="font-heading font-semibold text-lg text-primary">{c.t}</h3>
              <p className="mt-2 mb-4 font-body text-sm text-foreground-muted leading-relaxed">{c.d}</p>
              {c.to.startsWith("#") ? <a href={c.to} className="mt-auto inline-flex w-fit rounded-xl border-[1.5px] border-secondary px-4 py-2.5 font-body text-sm font-semibold text-secondary hover:bg-accent">{c.l}</a> : <Link to={c.to} className="mt-auto inline-flex w-fit rounded-xl border-[1.5px] border-secondary px-4 py-2.5 font-body text-sm font-semibold text-secondary hover:bg-accent">{c.l}</Link>}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="example-h" className="mb-10">
        <h2 id="example-h" className="font-heading font-semibold text-2xl text-primary mb-2">Worked example: a resident Indian in an outbound fund</h2>
        <p className="font-body text-foreground-muted mb-4">Made-up numbers, for a fund where the investor pays the tax. Not a forecast.</p>
        <div tabIndex={0} role="region" aria-label="Worked example, scroll sideways to see more" className="overflow-x-auto">
          <table className="w-full text-sm border-collapse"><caption className="sr-only">Worked example of India tax on a GIFT City fund</caption>
            <thead><tr className="bg-surface"><th className="text-left p-3 border border-border">Step</th><th className="text-left p-3 border border-border">What happens</th><th className="text-right p-3 border border-border">Amount</th></tr></thead>
            <tbody>
              <tr><td className="p-3 border border-border">1. Invest</td><td className="p-3 border border-border">USD 10,000 at ₹85.00</td><td className="p-3 border border-border text-right">₹8,50,000</td></tr>
              <tr><td className="p-3 border border-border">2. Sell after 30 months</td><td className="p-3 border border-border">USD 12,000 at ₹92.00</td><td className="p-3 border border-border text-right">₹11,04,000</td></tr>
              <tr><td className="p-3 border border-border">3. Gain in rupees</td><td className="p-3 border border-border">Sale value less cost</td><td className="p-3 border border-border text-right">₹2,54,000</td></tr>
              <tr><td className="p-3 border border-border">4. Long term?</td><td className="p-3 border border-border">Yes, held for more than 24 months</td><td className="p-3 border border-border text-right">12.5%</td></tr>
              <tr><td className="p-3 border border-border">5. Tax</td><td className="p-3 border border-border">12.5% = ₹31,750, plus 4% cess ₹1,270 (no surcharge with total income up to ₹50 lakh)</td><td className="p-3 border border-border text-right font-semibold text-primary">₹33,020</td></tr>
            </tbody>
          </table>
        </div>
        <p className="italic text-xs text-foreground-muted mt-3">The rupee's fall from ₹85 to ₹92 is part of the taxable gain, because India taxes the gain in rupees.</p>
      </section>

      <div className="mb-10"><TaxEstimator /></div>

      <section aria-labelledby="countries-h" className="mb-10">
        <h2 id="countries-h" className="font-heading font-semibold text-2xl text-primary mb-2">Tax where you live, at a glance</h2>
        <p className="font-body text-foreground-muted mb-4">The main point for each country. Full detail on the <Link to="/gift-city-funds-for-nri" className="text-secondary hover:underline">country pages</Link>.</p>
        <div tabIndex={0} role="region" aria-label="Country tax table, scroll sideways to see more" className="overflow-x-auto">
          <table className="w-full text-sm border-collapse"><caption className="sr-only">Main tax point by country of residence</caption>
            <thead><tr className="bg-surface"><th className="text-left p-3 border border-border">Country</th><th className="text-left p-3 border border-border">Main point for fund gains</th><th className="text-left p-3 border border-border">Watch out for</th></tr></thead>
            <tbody>
              {[
                ["UAE", "No personal income tax on individuals", "India's deemed-resident rule, section 6(7)"],
                ["UK", "Capital gains tax 18% or 24%, after a £3,000 annual exempt amount", "Offshore fund reporting status"],
                ["US", "Taxed on worldwide income", "PFIC rules; FBAR above USD 10,000"],
                ["Canada", "50% of a capital gain is taxable", "Form T1135 above CAD 100,000 of foreign property"],
                ["Singapore", "No capital gains tax", "Income received through partnerships"],
                ["Australia", "50% discount on gains held over 12 months", "Change announced from 1 July 2027"],
                ["Oman", "5% on income above OMR 42,000 from 1 January 2028", "Residents taxed on worldwide income"],
                ["Saudi Arabia, Kuwait, Bahrain, Qatar", "No personal income tax on individuals' personal investments", "Keep a Tax Residency Certificate"],
                ["Hong Kong", "Capital gains and dividends of individuals not taxed", "Gains treated as trading profits"],
                ["Germany", "25% flat tax plus 5.5% solidarity surcharge, after a €1,000 allowance", "Advance lump sum (Vorabpauschale) on funds"],
                ["New Zealand", "FIF rules above NZD 50,000 of foreign shares and funds, usually on 5% of opening value", "A bill proposes raising the threshold to NZD 100,000"],
              ].map(([c, m, w]) => <tr key={c}><td className="p-3 border border-border font-semibold text-primary">{c}</td><td className="p-3 border border-border">{m}</td><td className="p-3 border border-border">{w}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10 space-y-4 font-body text-foreground-muted">
        <p><strong className="text-primary">Regulatory framework.</strong> GIFT City funds sit under the IFSCA (International Financial Services Centres Authority), India's unified regulator for the IFSC. Fund Management Entities (FMEs) must be registered with IFSCA to operate, and different fund categories (Retail, Category I/II/III AIF, etc.) carry different regulatory conditions around investor eligibility, disclosure and structure.</p>
      </section>

      <section className="mb-10">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-4">India-side tax treatment (general reference)</h2>
        <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
          <table className="w-full text-sm border-collapse"><caption className="sr-only">India-side tax treatment (general reference)</caption>
            <thead><tr className="bg-surface"><th className="text-left p-3 border border-border">Income type</th><th className="text-left p-3 border border-border">Typical treatment (IFSC Cat III AIF)</th></tr></thead>
            <tbody>{rows.map(([a, b]) => <tr key={a}><td className="p-3 border border-border">{a}</td><td className="p-3 border border-border">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="italic text-xs text-foreground-muted mt-3">*Rates reference the specified-fund exemption in Schedule VI of the Income-tax Act, 2025 (Section 10(4D) of the 1961 Act until 31 March 2026) for specified funds meeting prescribed conditions, and are subject to change. Confirm current rates with your tax advisor.</p>
      </section>

      <section className="mb-10 font-body text-foreground-muted">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-3">For resident Indian investors: LRS & TCS</h2>
        <p>Resident investors accessing outbound GIFT City structures do so via the Liberalised Remittance Scheme (LRS), capped at USD 250,000 per person per financial year. Remittances above ₹10 lakh in a financial year attract 20% Tax Collected at Source (TCS) — this isn't an extra cost, but an advance tax you can claim back or adjust against your total tax liability when filing your return.</p>
      </section>

      <section className="mb-10 font-body text-foreground-muted">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-3">US-based? It's a different picture.</h2>
        <p>US tax law treats foreign funds very differently from Indian tax law — most notably through PFIC classification. If you're a US taxpayer, read the dedicated guide before going further. <Link to="/gift-city-funds-for-us-nris" className="text-secondary hover:underline">GIFT City Funds for US-Based NRIs →</Link></p>
      </section>

      <section className="mb-10 font-body text-foreground-muted space-y-4">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-3">The three questions that decide your tax</h2>
        <p>There is no single tax rate for "GIFT City funds". The outcome for any investor comes from three answers:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong className="text-primary">Where are you tax resident?</strong> A resident Indian, an NRI in Dubai and a US citizen holding the same fund can each owe different tax, in different countries.</li>
          <li><strong className="text-primary">What is the fund's structure?</strong> A Mutual Fund FoF, a Retail Feeder Fund, an AIF and a PMS portfolio are taxed differently, and an AIF's category matters too. See <Link to="/funds-explained" className="text-secondary hover:underline">fund structures</Link>.</li>
          <li><strong className="text-primary">Which way does the money go?</strong> An inbound fund invests in India; an outbound fund invests abroad. The India-side rules and the paperwork differ.</li>
        </ol>
      </section>

      <section className="mb-10 font-body text-foreground-muted space-y-4">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-3">India's tax and your country's tax</h2>
        <p>
          India taxes income that arises in India, and your country of residence usually taxes your worldwide income. Where both can tax the same income, a Double Taxation Avoidance Agreement (DTAA) between India and that country decides who taxes what and how credit is given. India has such treaties with the countries most NRIs live in, including the UAE, the UK, the US, Canada and Singapore.
        </p>
        <p>
          To use a treaty, you normally need a <strong className="text-primary">Tax Residency Certificate (TRC)</strong> from your country of residence. Fund houses often ask for it during onboarding, so obtain it before you invest rather than after.
        </p>
        <p>
          Country-specific points, such as the US PFIC rules or the UK's offshore fund rules, are covered in{" "}
          <Link to="/gift-city-funds-for-nri" className="text-secondary hover:underline">GIFT City funds for NRIs, country by country</Link>.
        </p>
      </section>

      <section className="mb-10 font-body text-foreground-muted space-y-4">
        <h2 className="font-heading font-semibold text-2xl text-primary mb-3">What to ask before you invest</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Is tax deducted inside the fund, and at what stage — on income, on gains, or on redemption?</li>
          <li>Does the fund issue the statements your home country needs for your tax return?</li>
          <li>For US persons: is the fund documented as Non-PFIC, or does it provide QEF information?</li>
          <li>For UK residents: does the fund have UK reporting fund status?</li>
          <li>For resident Indians: how will TCS on your LRS remittance be shown in your tax records?</li>
        </ul>
        <p>Take the answers to a qualified CA or tax adviser in your country of residence. They, not the fund, are responsible for your return.</p>
      </section>

      <section className="space-y-4 font-body text-foreground-muted leading-relaxed">
        <h2 className="font-heading font-semibold text-2xl text-primary">Tax benefits for IFSC units and funds in GIFT City</h2>
        <p>Most of GIFT City's headline tax benefits apply to businesses and funds set up in the IFSC, not directly to individual investors. As summarised in a tax note published on IFSCA's website:</p>
        <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
          <table className="w-full text-sm border-collapse"><caption className="sr-only">Tax benefits for IFSC units and funds in GIFT City</caption>
            <thead><tr><th className="text-left font-heading text-primary bg-surface border border-border px-3 py-2">Benefit</th><th className="text-left font-heading text-primary bg-surface border border-border px-3 py-2">What it means</th></tr></thead>
            <tbody>
              <tr><td className="border border-border px-3 py-2">Tax holiday (section 147, formerly Section 80LA)</td><td className="border border-border px-3 py-2">100% deduction of eligible business income for any 20 consecutive years out of 25 from tax year 2026-27 (10 out of 15 before the Finance Act, 2026)</td></tr>
              <tr><td className="border border-border px-3 py-2">Corporate tax and MAT</td><td className="border border-border px-3 py-2">Minimum Alternate Tax at a reduced 9% where MAT applies; not applicable if the unit opts for the new tax regime</td></tr>
              <tr><td className="border border-border px-3 py-2">Funds (Schedule VI, formerly Section 10(4D))</td><td className="border border-border px-3 py-2">Exemption for certain income of specified funds; start-of-operations date extended to 31 March 2030</td></tr>
              <tr><td className="border border-border px-3 py-2">Relocated funds</td><td className="border border-border px-3 py-2">Moving an offshore fund's assets into GIFT IFSC is tax-neutral, subject to conditions</td></tr>
              <tr><td className="border border-border px-3 py-2">Non-residents on IFSC exchanges</td><td className="border border-border px-3 py-2">Capital gains on specified securities exempt; 10% withholding on dividends; 9% on interest from IFSC-listed bonds</td></tr>
              <tr><td className="border border-border px-3 py-2">GST</td><td className="border border-border px-3 py-2">No GST on services received in, within or from the IFSC in specified cases</td></tr>
              <tr><td className="border border-border px-3 py-2">Stamp duty, STT and CTT</td><td className="border border-border px-3 py-2">None on transactions on GIFT IFSC exchanges</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm">Sources: <a href="https://www.incometaxindia.gov.in/w/section-147-91" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Income Tax Department, section 147 of the Income-tax Act, 2025</a>.</p>
        <h2 id="sunset-clause" className="font-heading font-semibold text-2xl text-primary pt-4">GIFT City sunset clause: 31 March 2030</h2>
        <p>The "sunset clause" is the deadline by which a unit or fund must start operations in GIFT IFSC, or relocate there, to claim certain tax concessions. Budget 2025 extended these dates from March 2025 (and, for some, 2026) to <strong className="text-primary">31 March 2030</strong>. This covers the specified-fund exemption (formerly Section 10(4D)), the IFSC unit deduction (formerly Section 80LA) and tax-neutral relocation of offshore funds. The date applies to the fund or unit starting operations, not to when you invest. Sources: <a href="https://www.business-standard.com/amp/budget/news/budget-2025-fm-sitharaman-doles-out-gifts-to-boost-activity-at-ifsc-125020101599_1.html" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Business Standard, 1 February 2025</a>; <a href="https://assets.kpmg.com/content/dam/kpmgsites/in/pdf/2025/02/financial-services-pov-union-budget-2025-26.pdf" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">KPMG Budget 2025 note</a>.</p>
        <h3 className="font-heading font-semibold text-lg text-primary">Is GIFT City a tax haven?</h3>
        <p>No. GIFT IFSC is part of India, with an Indian regulator, Indian tax law and India's tax treaties. It offers targeted incentives to attract financial business, but investors are still taxed under India's rules and those of the country where they live.</p>
      </section>

      <PageFaqs items={PAGE_FAQS} className="my-12" />

      <div className="bg-secondary/10 border border-secondary/30 p-6 rounded-lg">
        <p className="font-body text-sm text-primary"><strong>Disclaimer.</strong> Tax rules referenced above are general, current as of publication, and subject to change by the relevant authorities. This is not tax advice — consult a qualified CA or tax professional in your country of residence.</p>
      </div>
      <OfficialSources items={["ifsca", "incomeTax", "itTaxRates", "rbiLrs", "irs8621", "hmrcCgt", "craCapitalGains", "uaeTax", "irasOverseas", "atoCgtDiscount", "pwcOmanPit", "pwcSaudi", "pwcKuwait", "pwcBahrain", "pwcQatar", "pwcHongKong", "pwcGermany", "irdNzFif"]} />
    </div>
  </>
);

export default Taxation;