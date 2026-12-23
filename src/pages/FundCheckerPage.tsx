import { Link } from "react-router-dom";
import { GuidePage, p, a, type Faq } from "@/components/GuidePage";
import { FundChecklistTool } from "@/components/FundChecklistTool";

const faqs: Faq[] = [
  { q: "What does the GIFT City fund checklist do?", a: "You give four facts: where you live for tax, whether you want exposure abroad or to India, when you might need the money, and whether you are a US person. It shows general information on the types of GIFT City fund open to someone with those answers, the questions to check before choosing, and the limits that apply, such as LRS and TCS." },
  { q: "Will it tell me which fund to buy?", a: "No. It never names, scores or ranks a fund and never suggests an amount. Choosing a fund or an amount for a person is investment advice, which needs registration as an investment adviser with SEBI, or with IFSCA for GIFT City products." },
  { q: "What fund types are there in GIFT City?", a: "Among the retail funds on our list: index funds of funds, multi-asset funds, actively managed global equity funds and regional or theme funds that invest abroad, and India equity feeder funds for NRIs and foreign investors." },
];

const FundCheckerPage = () => (
  <GuidePage
    path="/gift-city-fund-checklist"
    headline="GIFT City Fund Checklist: Fund Types, Questions and Limits for Your Case"
    seoTitle="GIFT City Fund Checklist: Which Fund Type Fits Your Case?"
    description="Answer 4 questions to see the GIFT City fund types open to you, what each is commonly used for, what to check before choosing, and your LRS and TCS limits."
    crumb="Fund Checklist"
    datePublished="2026-12-24"
    reviewed="Last reviewed December 2026"
    kind="WebPage"
    faqs={faqs}
    sources={["ifsca", "ifscaDirectory", "rbiLrs", "incomeTax", "irs8621"]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> Answer four questions and see the general types of GIFT City fund open to you, what each is commonly used for, the questions to check before you choose and the limits that apply. It never names a fund or suggests an amount. For the reasoning behind each check, read <Link to="/how-to-choose-a-gift-city-fund" className={a}>how to choose a GIFT City fund</Link>.
    </p>
    <div className="mt-8"><FundChecklistTool /></div>
  </GuidePage>
);

export default FundCheckerPage;
