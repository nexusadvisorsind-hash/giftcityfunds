import { Link } from "react-router-dom";
import { GuidePage, h2, h3, p, a, ul, table, th, td, type Faq } from "@/components/GuidePage";
import { AifNotice } from "@/components/AifNotice";

const faqs: Faq[] = [
  { q: "What is the full form of AIF?", a: "AIF stands for Alternative Investment Fund. In India it is a privately pooled investment fund registered with SEBI under the SEBI (Alternative Investment Funds) Regulations, 2012." },
  { q: "Is an AIF regulated by SEBI?", a: "Yes. AIFs set up in India are registered with and regulated by SEBI under the AIF Regulations, 2012. AIF-type funds set up in GIFT City are regulated by IFSCA instead, under the IFSCA (Fund Management) Regulations, 2025." },
  { q: "What is the minimum investment in an AIF?", a: "₹1 crore per investor under SEBI's rules. Employees and directors of the AIF or its manager can invest from ₹25 lakh, and accredited investors are exempt from the ₹1 crore minimum." },
  { q: "What is the difference between Category I, II and III AIFs?", a: "Category I invests in start-ups, early-stage and social ventures, SMEs, infrastructure and similar sectors. Category III uses diverse or complex trading strategies and may use leverage. Category II is everything else, such as private equity and debt funds, and cannot borrow beyond SEBI's limits." },
  { q: "Can NRIs invest in an AIF?", a: "SEBI's rules allow an AIF to accept investment from Indian, foreign and non-resident Indian investors. Whether a particular scheme accepts you, and on what terms, is set out in its placement memorandum." },
  { q: "Is an AIF the same as a mutual fund?", a: "No. A mutual fund is offered to the public under the SEBI Mutual Fund Regulations. An AIF is a privately pooled fund, open only to eligible investors with a high minimum, and it cannot be advertised to the public." },
  { q: "What is the lock-in period of an AIF?", a: "SEBI does not set a separate lock-in, but Category I and II AIFs are close-ended with a minimum tenure of three years, so money usually stays invested until the fund ends. A close-ended fund's tenure can be extended by up to two years with the approval of two-thirds of investors by value. Category III AIFs can be open-ended." },
  { q: "Can I withdraw from an AIF early?", a: "Category I and II AIFs are close-ended with a minimum tenure of three years, so money is usually locked in until the fund ends. Category III AIFs can be open-ended or close-ended. The placement memorandum sets out any exit terms." },
  { q: "How do I check whether an AIF is registered?", a: "Find the SEBI registration number in the placement memorandum and check it against SEBI's list of registered AIFs on sebi.gov.in. For a GIFT City fund, check the fund manager in the IFSCA directory of regulated entities." },
];

const WhatIsAif = () => (
  <GuidePage
    path="/what-is-aif"
    headline="What Is AIF? Alternative Investment Fund Meaning and Types in India"
    seoTitle="What Is AIF? Full Form, Meaning & Types of AIF in India"
    description="AIF full form is Alternative Investment Fund. Its meaning, SEBI's three types (Category I, II and III), the ₹1 crore minimum, lock-in and key rules."
    crumb="What Is an AIF"
    datePublished="2026-12-21"
    reviewed="Last reviewed December 2026"
    notice={AifNotice}
    hideContact
    faqs={faqs}
    sources={["sebiAifRegs", "sebi", "ifscaFmRegsText", "ifscaDirectory"]}
    extraSchema={[{
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: "Alternative Investment Fund (AIF)",
      alternateName: "AIF",
      description: "A privately pooled investment fund set up in India and registered with SEBI under the SEBI (Alternative Investment Funds) Regulations, 2012, which raises money only by private placement and is classified as Category I, II or III.",
      url: "https://giftcityfunds.in/what-is-aif",
      inDefinedTermSet: "https://giftcityfunds.in/gift-city-glossary",
    }]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> The <strong className="text-primary">AIF full form is Alternative Investment Fund</strong>. In India, the AIF meaning comes from SEBI's AIF Regulations, 2012: an AIF is a privately pooled fund set up in India, as a trust, company, LLP or body corporate, that collects money from investors and invests it under a stated policy. It is not a mutual fund. Most investors need to put in at least <strong className="text-primary">₹1 crore</strong>, and an AIF may raise money <strong className="text-primary">only by private placement</strong>, never by public advertisement.
    </p>

    <h2 className={h2}>Types of AIF: Category I, II and III</h2>
    <p className={p}>There are three types of AIF in India. SEBI places every AIF in one category under Regulation 3(4) of the AIF Regulations.</p>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto mt-4">
      <table className={table}><caption className="sr-only">SEBI AIF categories</caption>
        <thead><tr><th className={th}></th><th className={th}>Category I</th><th className={th}>Category II</th><th className={th}>Category III</th></tr></thead>
        <tbody>
          <tr><td className={th}>What it invests in</td><td className={td}>Start-ups, early-stage and social ventures, SMEs, infrastructure, and other sectors the government treats as socially or economically desirable</td><td className={td}>Anything that is not Category I or III</td><td className={td}>Diverse or complex trading strategies, which may include listed or unlisted derivatives</td></tr>
          <tr><td className={th}>Types named in the rules</td><td className={td}>Venture capital, SME, angel, social impact, infrastructure and special situation funds</td><td className={td}>Private equity and debt funds</td><td className={td}>Hedge-fund style strategies</td></tr>
          <tr><td className={th}>Structure</td><td className={td}>Close-ended, minimum 3 years</td><td className={td}>Close-ended, minimum 3 years</td><td className={td}>Open-ended or close-ended</td></tr>
          <tr><td className={th}>Borrowing</td><td className={td}>Only temporary, for day-to-day needs</td><td className={td}>Only temporary, for day-to-day needs</td><td className={td}>Leverage allowed with investor consent, up to SEBI's limit</td></tr>
          <tr><td className={th}>Tax</td><td className={td}>Pass-through for most income</td><td className={td}>Pass-through for most income</td><td className={td}>No pass-through</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3 text-sm`}>
      "Temporary" borrowing for Category I and II means no more than 30 days at a time, no more than four times a year, and no more than 10% of investable funds (Regulations 16 and 17). Tax is explained in <Link to="/aif-taxation" className={a}>AIF taxation in India</Link>.
    </p>

    <h2 className={h2}>SEBI AIF rules at a glance</h2>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}><caption className="sr-only">Key SEBI AIF rules</caption>
        <thead><tr><th className={th}>Rule</th><th className={th}>What SEBI requires</th><th className={th}>Regulation</th></tr></thead>
        <tbody>
          <tr><td className={th}>Minimum per investor</td><td className={td}>₹1 crore; ₹25 lakh for employees and directors of the AIF or its manager; accredited investors are exempt</td><td className={td}>10(c)</td></tr>
          <tr><td className={th}>Minimum scheme size</td><td className={td}>₹20 crore (₹5 crore for a social impact fund scheme)</td><td className={td}>10(b)</td></tr>
          <tr><td className={th}>Maximum investors</td><td className={td}>1,000 per scheme; accredited investors are not counted</td><td className={td}>10(f)</td></tr>
          <tr><td className={th}>Form of units</td><td className={td}>Dematerialised (demat)</td><td className={td}>10(aa)</td></tr>
          <tr><td className={th}>How money is raised</td><td className={td}>Private placement only, through a placement memorandum filed with SEBI through a merchant banker</td><td className={td}>4(b), 10(g), 12</td></tr>
          <tr><td className={th}>Manager's own money in the fund</td><td className={td}>At least 2.5% of the corpus or ₹5 crore, whichever is lower; for Category III, 5% or ₹10 crore</td><td className={td}>10(d)</td></tr>
          <tr><td className={th}>Extending a close-ended fund</td><td className={td}>Up to 2 years, with approval of two-thirds of investors by value</td><td className={td}>13</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3`}>
      Who counts as an accredited investor, and the GIFT City minimums, are on <Link to="/aif-minimum-investment" className={a}>AIF minimum investment</Link>.
    </p>

    <h2 className={h2}>AIF vs mutual fund</h2>
    <ul className={ul}>
      <li><strong className="text-primary">Who can invest:</strong> a mutual fund is open to the public; an AIF is open only to eligible investors who meet its minimum or are accredited.</li>
      <li><strong className="text-primary">How it is offered:</strong> a mutual fund can advertise; an AIF can raise money only by private placement.</li>
      <li><strong className="text-primary">What it can hold:</strong> AIFs can invest in unlisted companies, private credit and complex strategies that mutual funds generally cannot.</li>
      <li><strong className="text-primary">Liquidity and lock-in:</strong> most mutual funds let you redeem on any business day. There is no separate AIF lock-in period in SEBI's rules, but Category I and II AIFs are close-ended with a minimum three-year tenure, so money is usually locked in until the fund ends.</li>
    </ul>
    <p className={`${p} mt-3`}>
      For a side-by-side view with portfolio management services, see <Link to="/insights/aif-vs-pms-vs-fof" className={a}>AIF vs PMS vs mutual fund FoF</Link>.
    </p>

    <h2 className={h2}>SEBI AIFs and GIFT City AIFs</h2>
    <p className={p}>
      AIF-type funds can also be set up in GIFT City. Those are regulated by IFSCA, not SEBI, under the IFSCA (Fund Management) Regulations, 2025. IFSCA does not use Categories I, II and III; it uses scheme types such as <strong className="text-primary">venture capital schemes</strong> and <strong className="text-primary">restricted schemes</strong>, usually in US Dollars. See <Link to="/gift-city-aif" className={a}>GIFT City AIF explained</Link>.
    </p>

    <h2 className={h2}>How to check that an AIF is registered</h2>
    <ol className="list-decimal pl-6 space-y-2 font-body text-foreground-muted leading-relaxed">
      <li>Ask for the placement memorandum and find the SEBI registration number. SEBI AIF numbers start with IN/AIF1, IN/AIF2 or IN/AIF3, which shows the category.</li>
      <li>Search for that number in SEBI's list of registered Alternative Investment Funds on <a href="https://www.sebi.gov.in/" target="_blank" rel="noopener noreferrer" className={a}>sebi.gov.in</a>.</li>
      <li>For a GIFT City fund, search for the fund management entity in the <a href="https://ifsca.gov.in/DirectoryList" target="_blank" rel="noopener noreferrer" className={a}>IFSCA directory of regulated entities</a>.</li>
      <li>Pay only into the fund's own account named in its documents, never into a personal account.</li>
    </ol>

    <h2 className={h2}>Risks to understand</h2>
    <ul className={ul}>
      <li><strong className="text-primary">Lock-in:</strong> close-ended funds usually return money only when investments are sold, which can take years.</li>
      <li><strong className="text-primary">Valuation:</strong> unlisted holdings are valued periodically, not priced every day like listed shares.</li>
      <li><strong className="text-primary">Concentration:</strong> an AIF may hold a small number of companies or loans.</li>
      <li><strong className="text-primary">Leverage:</strong> Category III funds may borrow or use derivatives, which can magnify losses as well as gains.</li>
      <li><strong className="text-primary">Fees:</strong> AIFs commonly charge a management fee and may charge a performance fee; the placement memorandum sets out every charge.</li>
    </ul>

    <h3 className={h3}>Why these pages do not name any AIF</h3>
    <p className={p}>
      SEBI's rules bar an AIF from inviting the public to subscribe (Regulation 4(b)) and allow it to raise money only by private placement (Regulation 10(g)). To stay within those rules, this site explains how AIFs work in general and does not name, compare or recommend any AIF scheme.
    </p>
  </GuidePage>
);

export default WhatIsAif;
