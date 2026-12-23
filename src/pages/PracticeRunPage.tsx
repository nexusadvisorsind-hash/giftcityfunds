import { Link } from "react-router-dom";
import { GuidePage, p, a, type Faq } from "@/components/GuidePage";
import PracticeRun from "@/components/PracticeRun";

const faqs: Faq[] = [
  { q: "What is the GIFT City practice run?", a: "A free, step-by-step practice of investing in a GIFT City fund. You pick a sample fund, fill a sample KYC form, send practice money, receive units, and see an illustration of the tax when you sell. No real money moves and nothing you type in the practice is saved." },
  { q: "Are the funds in the practice run real?", a: "No. They are sample funds built to work like real GIFT City funds, with real-style minimums and the same rules on who can invest. The practice tells you how many real retail funds on our list accept someone like you, with a link to the list." },
  { q: "Is the tax in the practice run accurate?", a: "It follows the Income-tax Act, 2025 as it applies to tax year 2026-27 for a resident Indian where the investor pays the tax: 12.5% on gains after 24 months, the slab rate before that, surcharge (capped at 15% on long-term gains) and 4% cess. It is an illustration; actual liability depends on your full income and the fund's own tax treatment." },
  { q: "Does the practice run work for NRIs?", a: "Yes. Choose your country of residence and the practice shows the NRI route: money from your overseas account, no LRS or TCS, the documents you need and the filings your country expects." },
];

const PracticeRunPage = () => (
  <GuidePage
    path="/gift-city-practice-run"
    headline="GIFT City Practice Run: Try Investing in a GIFT City Fund, Start to Finish"
    seoTitle="GIFT City Practice Run: Try Investing Step by Step (Free)"
    description="Practise investing in a GIFT City fund in 8 steps with sample details: pick a fund, fill KYC, send money, see TCS and the tax when you sell. No real money."
    crumb="Practice Run"
    datePublished="2026-12-24"
    reviewed="Last reviewed December 2026"
    kind="WebPage"
    faqs={faqs}
    sources={["ifsca", "rbiLrs", "incomeTax", "itTaxRates"]}
    wide
  >
    <p className={`${p} max-w-3xl`}>
      <strong className="text-primary">How it works.</strong> Eight stops, about three minutes: tell us where you live for tax, pick a sample fund, fill a sample KYC form, send practice money (residents see the TCS), receive units, see what to file each year, then sell and see an illustration of the tax. Your journey notes build as you go. Want the theory first? Read <Link to="/gift-city-investor-journey" className={a}>the investor journey</Link> or <Link to="/how-to-choose-a-gift-city-fund" className={a}>how to choose a fund</Link>.
    </p>
    <div className="mt-8"><PracticeRun /></div>
  </GuidePage>
);

export default PracticeRunPage;
