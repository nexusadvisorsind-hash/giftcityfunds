import { Link } from "react-router-dom";
import { FundHousePage } from "@/components/FundHousePage";
import { h2, p, a, ul } from "@/components/GuidePage";

const Dsp = () => (
  <FundHousePage
    path="/dsp-gift-city-funds"
    house="DSP"
    name="DSP"
    headline="DSP GIFT City Funds: DSP Global Equity Fund and India Funds"
    seoTitle="DSP GIFT City Global Equity Fund: USD 5,000 Minimum, How to Invest"
    description="DSP GIFT City Global Equity Fund for resident Indians under LRS: USD 5,000 minimum, 1% exit load within 24 months, plus DSP's India funds and how to invest."
    datePublished="2026-11-02"
    intro={<>DSP runs its GIFT City funds through <strong className="text-primary">DSP Fund Managers IFSC</strong>. Its <strong className="text-primary">DSP Global Equity Fund</strong> is an open-ended retail fund for resident Indians under LRS, from USD 5,000. DSP also names three India funds (India Fund IFSC, India Equity Opps and India Absolute Return) but publishes few details about them.</>}
    entity={[
      ["Fund management entity", "DSP Fund Managers IFSC Private Limited"],
      ["Website", <a key="w" href="https://giftcity.dspim.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">giftcity.dspim.com</a>],
      ["Exit load (Global Equity Fund)", "1% within 24 months, per DSP's product page"],
    ]}
    extra={<>
      <h2 className={h2}>How to invest in the DSP GIFT City Global Equity Fund</h2>
      <ol className={ul.replace("list-disc", "list-decimal")}>
        <li>Check you are eligible: the fund is open to resident Indians investing under the Liberalised Remittance Scheme, and to other eligible investors named in the offer document. Our <Link to="/gift-city-route-checker" className={a}>route checker</Link> helps.</li>
        <li>Read the offer document and complete the application and KYC steps listed on <a href="https://giftcity.dspim.com/" target="_blank" rel="noopener noreferrer" className={a}>giftcity.dspim.com</a>.</li>
        <li>Send at least USD 5,000 from your Indian bank under <Link to="/insights/lrs-tcs-gift-city" className={a}>LRS</Link>; TCS applies above ₹10 lakh a year and is adjustable against your tax.</li>
        <li>Note the 1% exit load if you redeem within 24 months, and track statements on the fund house website. For tax, see <Link to="/taxation" className={a}>GIFT City funds taxation</Link>.</li>
      </ol>
      <p className={p}>See all funds in the <Link to="/gift-city-fund-list" className={a}>GIFT City mutual funds list</Link>, or start with our overview of <Link to="/" className={a}>GIFT City funds</Link>.</p>
    </>}
    faqs={[
      { q: "Does DSP have a GIFT City fund?", a: "Yes. DSP Fund Managers IFSC runs the DSP Global Equity Fund, an open-ended retail fund for resident Indians investing under LRS, and lists India funds for global investors." },
      { q: "What is the minimum for the DSP Global Equity Fund?", a: "USD 5,000 for the first investment and USD 500 for top-ups, per DSP's GIFT City product page." },
      { q: "What does the DSP Global Equity Fund invest in?", a: "A concentrated, actively managed portfolio of global companies." },
    ]}
  />
);
export default Dsp;
