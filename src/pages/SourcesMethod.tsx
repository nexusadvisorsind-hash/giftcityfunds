import { Link } from "react-router-dom";
import { GuidePage, h2, p, a, table, th, td, type Faq } from "@/components/GuidePage";
import { FUND_COUNT, HOUSE_COUNT } from "@/data/funds";

const faqs: Faq[] = [
  { q: "Where does GIFT City Funds get its information?", a: "From official sources first: IFSCA, SEBI, RBI and Income Tax Department documents, each fund's offer document and the fund house's own website. Where no official page exists, a fact is shown only if two independent sources agree, and the source is linked." },
  { q: "Why doesn't GIFT City Funds show NAVs, returns or rankings?", a: "The site is run by an AMFI-registered Mutual Fund Distributor, and distributor rules restrict performance claims and scheme comparisons. Each fund page links to the fund house's own page for its NAV and performance." },
  { q: "How often is the information checked?", a: "Each page shows the date it was last reviewed. Rules and tax pages are checked when a regulator issues a circular and after each Union Budget; fund details are checked against the fund house when a fund launches or changes." },
];

const SourcesMethod = () => (
  <GuidePage
    path="/sources-and-method"
    headline="Where Our Facts Come From: Sources and Method"
    seoTitle="Sources and Method: How GIFT City Funds Checks Its Facts"
    description="How giftcityfunds.in sources every fact: IFSCA, SEBI, RBI and tax documents and fund offer documents, and what we do when a figure isn't published."
    crumb="Sources and Method"
    datePublished="2026-12-24"
    reviewed="Last reviewed December 2026"
    kind="WebPage"
    faqs={faqs}
    sources={["ifsca", "sebi", "rbiLrs", "incomeTax", "amfi"]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> Every fact on this site comes from an official source, such as IFSCA, SEBI, RBI, the Income Tax Department or a fund's own offer document, or from two independent sources that agree. Each page links to its sources and shows when it was last reviewed. When a figure isn't published, we say so; we never estimate it.
    </p>

    <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[[String(FUND_COUNT), "retail funds tracked"], [String(HOUSE_COUNT), "fund houses"], ["Official", "sources first"], ["Dated", "every page"]].map(([v, l]) => (
        <div key={l} className="flex flex-col-reverse rounded-2xl border border-border bg-white p-4"><dt className="font-body text-sm text-foreground-muted">{l}</dt><dd className="font-heading text-2xl font-extrabold text-primary">{v}</dd></div>
      ))}
    </dl>

    <h2 className={h2}>What we show, and where it comes from</h2>
    <div tabIndex={0} role="region" aria-label="Sources table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}><caption className="sr-only">Where each kind of fact comes from</caption>
        <thead><tr><th className={th}>What we show</th><th className={th}>Where it comes from</th><th className={th}>How we keep it right</th></tr></thead>
        <tbody>
          <tr><td className={td}>Fund minimums, eligibility, inbound or outbound</td><td className={td}>The fund's offer document and the fund house's website; launch reports only where the fund house has not published</td><td className={td}>Shown as printed, with the source linked on each fund page</td></tr>
          <tr><td className={td}>Rules and limits</td><td className={td}>IFSCA, SEBI and RBI regulations, circulars and FAQs</td><td className={td}>Regulation or circular cited; re-checked when a rule changes</td></tr>
          <tr><td className={td}>Indian tax</td><td className={td}>The Income-tax Act, 2025, the Finance Act and Income Tax Department pages</td><td className={td}>Section numbers cited; reviewed after each Union Budget</td></tr>
          <tr><td className={td}>Tax in other countries</td><td className={td}>Each country's tax authority, or PwC Worldwide Tax Summaries</td><td className={td}>Source and its review date shown on each country page</td></tr>
          <tr><td className={td}>Restricted schemes and AIFs</td><td className={td}>The IFSCA register and the scheme's own public pages</td><td className={td}>Listed for reference only, as published</td></tr>
        </tbody>
      </table>
    </div>

    <h2 className={h2}>When a figure isn't published</h2>
    <p className={p}>We write "Not published" and, where useful, "ask the fund house". We do not estimate, round up or fill a gap from a similar fund.</p>

    <h2 className={h2}>What we don't show</h2>
    <p className={p}>
      We don't show NAVs, past returns, rankings or "top funds". The site is run by Anup Vatyani, an AMFI-registered Mutual Fund Distributor (ARN 106715), and distributor rules restrict performance claims and scheme comparisons. For a fund's NAV and performance, each <Link to="/gift-city-fund-list" className={a}>fund page</Link> links to the fund house's own page. Tools such as the <Link to="/taxation#tax-estimator" className={a}>tax estimator</Link> and the practice run use sample figures and are labelled as illustrations.
    </p>

    <h2 className={h2}>Found something wrong?</h2>
    <p className={p}>Email <a href="mailto:info@giftcityfunds.in" className={a}>info@giftcityfunds.in</a> with the page and the source. We check and correct, and note the change on the <Link to="/gift-city-rules-updates" className={a}>rules and updates log</Link> where it affects investors.</p>
  </GuidePage>
);

export default SourcesMethod;
