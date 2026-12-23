import { Link } from "react-router-dom";
import { FundHousePage } from "@/components/FundHousePage";
import { h2, p, a, ul, table, th, td } from "@/components/GuidePage";

const Ppfas = () => (
  <FundHousePage
    path="/parag-parikh-gift-city-fund"
    house="PPFAS (Parag Parikh)"
    name="Parag Parikh (PPFAS)"
    headline="PPFAS GIFT City Funds: Parag Parikh S&P 500 and Nasdaq 100 FoFs, India Flexi Cap"
    seoTitle="Parag Parikh GIFT City Fund: All 3 Funds, Minimums, Eligibility"
    description="All three Parag Parikh (PPFAS) GIFT City funds side by side: S&P 500 and Nasdaq 100 FoFs for residents from USD 500, India Flexi Cap for NRIs."
    datePublished="2026-11-02"
    intro={<>PPFAS runs its GIFT City funds through <strong className="text-primary">PPFAS Alternate Asset Managers IFSC</strong>. For resident Indians it offers two outbound funds of funds tracking the S&P 500 and the Nasdaq 100, with a <strong className="text-primary">USD 500 minimum since 25 August 2026</strong>. For NRIs, OCIs and foreign investors it launched the <strong className="text-primary">Parag Parikh India Flexi Cap Fund</strong>, a US dollar feeder into the domestic Parag Parikh Flexi Cap Fund (USD 10,000 minimum; NFO 6 to 27 November 2026, as reported).</>}
    entity={[
      ["Fund management entity", "PPFAS Alternate Asset Managers IFSC Private Limited (FME, Retail)"],
      ["IFSCA registration", "FDM2025FMR0814"],
      ["Address", "Pragya II, Block 15C1, Road 11, GIFT City, Gandhinagar"],
      ["Website", <a key="w" href="https://gift.ppfas.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">gift.ppfas.com</a>],
    ]}
    extra={<>
      <h2 className={h2}>PPFAS GIFT City funds at a glance</h2>
      <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
        <table className={table}>
          <caption className="sr-only">PPFAS GIFT City funds compared</caption>
          <thead><tr><th scope="col" className={th}>Fund</th><th scope="col" className={th}>For</th><th scope="col" className={th}>Invests in</th><th scope="col" className={th}>Minimum</th></tr></thead>
          <tbody>
            <tr><td className={td}>Parag Parikh IFSC S&amp;P 500 Fund of Fund</td><td className={td}>Resident Indians (LRS)</td><td className={td}>Invesco S&amp;P 500 UCITS ETF</td><td className={td}>USD 500</td></tr>
            <tr><td className={td}>Parag Parikh IFSC Nasdaq 100 Fund of Fund</td><td className={td}>Resident Indians (LRS)</td><td className={td}>Invesco Nasdaq-100 UCITS ETF</td><td className={td}>USD 500</td></tr>
            <tr><td className={td}>Parag Parikh India Flexi Cap Fund</td><td className={td}>NRIs, OCIs, foreign investors</td><td className={td}>Parag Parikh Flexi Cap Fund (feeder)</td><td className={td}>USD 10,000</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>How to invest in the PPFAS GIFT City funds</h2>
      <ol className={ul.replace("list-disc", "list-decimal")}>
        <li>Check which fund your residency allows: the S&amp;P 500 and Nasdaq 100 funds for resident Indians, the India Flexi Cap fund for NRIs and foreign investors. Our <Link to="/gift-city-fund-checklist" className={a}>fund checklist</Link> shows which fund types are open to you.</li>
        <li>Read the offer document and complete the application and KYC steps listed on <a href="https://gift.ppfas.com/" target="_blank" rel="noopener noreferrer" className={a}>gift.ppfas.com</a>.</li>
        <li>Residents send US dollars from their Indian bank under the <Link to="/insights/lrs-tcs-gift-city" className={a}>Liberalised Remittance Scheme</Link>; TCS applies above ₹10 lakh a year and is adjustable against your tax. NRIs invest from an eligible overseas bank account.</li>
        <li>Track NAV and statements on the fund house website. For tax, see <Link to="/taxation" className={a}>GIFT City funds taxation</Link>.</li>
      </ol>
      <p className={p}>New to the topic? Start with our overview of <Link to="/" className={a}>GIFT City funds</Link> or the full <Link to="/gift-city-fund-list" className={a}>GIFT City mutual funds list</Link>.</p>
    </>}
    faqs={[
      { q: "What is PPFAS GIFT?", a: "PPFAS GIFT is the GIFT City arm of the PPFAS group, the fund house behind Parag Parikh Mutual Fund. Its legal name is PPFAS Alternate Asset Managers IFSC Private Limited, registered with IFSCA (FDM2025FMR0814), not SEBI." },
      { q: "Does Parag Parikh have a GIFT City fund?", a: "Yes. PPFAS Alternate Asset Managers IFSC runs the Parag Parikh IFSC S&P 500 Fund of Fund and the Parag Parikh IFSC Nasdaq 100 Fund of Fund, and the Parag Parikh India Flexi Cap Fund for NRIs, OCIs and foreign investors, whose NFO ran from 6 to 27 November 2026 (as reported by Business Today and Angel One)." },
      { q: "What is the minimum investment in the PPFAS GIFT City funds?", a: "USD 500 for the S&P 500 and Nasdaq 100 funds of funds, for both the first and later investments, since 25 August 2026 (it was USD 5,000). The India Flexi Cap fund lists USD 10,000." },
      { q: "Who can invest in the Parag Parikh S&P 500 and Nasdaq 100 GIFT City funds?", a: "Resident Indians, under the Liberalised Remittance Scheme. TCS applies to remittances above ₹10 lakh a year and can be claimed back in your tax return." },
      { q: "Is the Parag Parikh India Flexi Cap GIFT fund open?", a: "Its NFO ran from 6 to 27 November 2026, as reported. Check gift.ppfas.com for whether it is open for fresh investment today. It is for NRIs, OCIs and foreign investors, not resident Indians, with a USD 10,000 minimum." },
      { q: "What is the difference between the PPFAS S&P 500 and Nasdaq 100 GIFT City funds?", a: "Both are funds of funds for resident Indians with a USD 500 minimum. The S&P 500 fund invests in an Invesco S&P 500 UCITS ETF (about 500 large US companies); the Nasdaq 100 fund invests in an Invesco Nasdaq-100 UCITS ETF (100 large non-financial companies listed on Nasdaq)." },
      { q: "Where can I check the NAV of the PPFAS GIFT City funds?", a: "On the official PPFAS GIFT website, gift.ppfas.com. We do not publish NAVs or returns; the fund house's own page is the reliable source." },
      { q: "Can NRIs invest in the Parag Parikh S&P 500 or Nasdaq 100 GIFT City funds?", a: "These two funds of funds are listed for resident Indians investing under LRS. For NRIs, PPFAS offers the Parag Parikh India Flexi Cap Fund instead. Check the offer document for your own case." },
    ]}
  />
);
export default Ppfas;
