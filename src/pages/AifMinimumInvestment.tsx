import { Link } from "react-router-dom";
import { GuidePage, h2, p, a, ul, table, th, td, type Faq } from "@/components/GuidePage";
import { AifNotice } from "@/components/AifNotice";

const faqs: Faq[] = [
  { q: "What is the minimum investment in an AIF in India?", a: "₹1 crore per investor under Regulation 10(c) of the SEBI AIF Regulations. Employees and directors of the AIF or its manager can invest from ₹25 lakh. Accredited investors are exempt from the ₹1 crore minimum." },
  { q: "Who is an accredited investor in India?", a: "An individual, HUF, family trust or sole proprietorship with annual income of at least ₹2 crore; or net worth of at least ₹7.5 crore with at least ₹3.75 crore in financial assets; or income of at least ₹1 crore plus net worth of at least ₹5 crore with at least ₹2.5 crore in financial assets. Since October 2026, securities market exposure of at least ₹5 crore, as SEBI specifies, is another route." },
  { q: "Do accredited investors have any minimum in an AIF?", a: "SEBI's ₹1 crore minimum does not apply to accredited investors. A scheme can still set its own minimum in its placement memorandum." },
  { q: "What is the minimum investment in a GIFT City AIF?", a: "Under the IFSCA (Fund Management) Regulations, 2025, a restricted scheme takes accredited investors or investors putting in at least USD 150,000 (USD 40,000 for the fund manager's own staff). A venture capital scheme needs at least USD 250,000 (USD 60,000 for staff) and can have no more than 50 investors." },
  { q: "How many investors can an AIF have?", a: "Up to 1,000 per scheme under SEBI's rules, and accredited investors are not counted towards that limit. A GIFT City restricted scheme can also have up to 1,000 investors; a venture capital scheme up to 50." },
  { q: "Can a resident Indian invest in a GIFT City AIF?", a: "A resident Indian pays for a GIFT City investment under the Liberalised Remittance Scheme, which has an annual limit and tax collected at source on larger remittances. Whether a particular scheme accepts residents is set out in its placement memorandum." },
];

const AifMinimumInvestment = () => (
  <GuidePage
    path="/aif-minimum-investment"
    headline="AIF Minimum Investment: The ₹1 Crore Rule, Accredited Investors and GIFT City Limits"
    seoTitle="AIF Minimum Investment: ₹1 Crore Rule, Exemptions & GIFT City"
    description="AIF minimum investment (ticket size) is ₹1 crore under SEBI rules; accredited investors are exempt. GIFT City AIFs need USD 150,000. Rules, with sources."
    crumb="AIF Minimum Investment"
    datePublished="2026-12-21"
    reviewed="Last reviewed December 2026"
    notice={AifNotice}
    hideContact
    faqs={faqs}
    sources={["sebiAifRegs", "ifscaFmRegsText", "ifscaFmRegs", "rbiLrs"]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> The minimum investment in an AIF registered with SEBI, often called the ticket size, is <strong className="text-primary">₹1 crore</strong> per investor, or <strong className="text-primary">₹25 lakh</strong> from its own employees and directors. <strong className="text-primary">Accredited investors</strong> are exempt from that minimum. In GIFT City, a restricted scheme takes accredited investors or investors putting in at least <strong className="text-primary">USD 150,000</strong>.
    </p>

    <h2 className={h2}>Minimum investment in an AIF in India (SEBI rules)</h2>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}><caption className="sr-only">SEBI AIF minimum investment</caption>
        <thead><tr><th className={th}>Investor</th><th className={th}>Minimum per investor</th></tr></thead>
        <tbody>
          <tr><td className={th}>Most investors</td><td className={td}>₹1 crore</td></tr>
          <tr><td className={th}>Employees or directors of the AIF or its manager</td><td className={td}>₹25 lakh</td></tr>
          <tr><td className={th}>Accredited investors</td><td className={td}>SEBI's ₹1 crore minimum does not apply</td></tr>
          <tr><td className={th}>Social impact fund investing only in not-for-profits on a social stock exchange</td><td className={td}>₹1,000 (reduced from ₹2 lakh on 18 April 2026)</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3 text-sm`}>Source: Regulation 10(c), SEBI (Alternative Investment Funds) Regulations, 2012. A scheme may set a higher minimum in its placement memorandum.</p>

    <h2 className={h2}>Who is an accredited investor</h2>
    <p className={p}>An accredited investor holds a certificate of accreditation. For an individual, HUF, family trust or sole proprietorship, any one of these tests is enough:</p>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto mt-4">
      <table className={table}><caption className="sr-only">Accredited investor eligibility for individuals</caption>
        <thead><tr><th className={th}>Route</th><th className={th}>Test</th></tr></thead>
        <tbody>
          <tr><td className={th}>Income</td><td className={td}>Annual income of at least ₹2 crore</td></tr>
          <tr><td className={th}>Net worth</td><td className={td}>Net worth of at least ₹7.5 crore, of which at least ₹3.75 crore is in financial assets</td></tr>
          <tr><td className={th}>Income and net worth</td><td className={td}>Annual income of at least ₹1 crore and net worth of at least ₹5 crore, of which at least ₹2.5 crore is in financial assets</td></tr>
          <tr><td className={th}>Securities market exposure (from October 2026)</td><td className={td}>At least ₹5 crore, as specified by SEBI</td></tr>
        </tbody>
      </table>
    </div>
    <ul className={`${ul} mt-4`}>
      <li><strong className="text-primary">Companies and LLPs:</strong> net worth of at least ₹50 crore, or (from October 2026) securities market exposure of at least ₹20 crore. A partnership also qualifies if each partner qualifies.</li>
      <li><strong className="text-primary">Who accredits:</strong> an accreditation agency issues the certificate; since October 2026, specified SEBI-registered entities can also accredit investors, in the manner SEBI sets.</li>
      <li><strong className="text-primary">Non-residents:</strong> the October 2026 amendment changed how persons resident outside India are treated, so check the current position with the accreditation agency before relying on it.</li>
    </ul>
    <p className={`${p} mt-3 text-sm`}>Source: Regulation 2(1)(ab), SEBI AIF Regulations, including the AIF (Third Amendment) Regulations, 2026 (notification SEBI/LAD-NRO/GN/2026/326 of 9 October 2026).</p>

    <h2 className={h2}>Minimum investment in a GIFT City AIF</h2>
    <p className={p}>GIFT City AIF-type funds follow IFSCA's rules, which are set in US Dollars.</p>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto mt-4">
      <table className={table}><caption className="sr-only">GIFT City minimum investment by scheme type</caption>
        <thead><tr><th className={th}></th><th className={th}>Restricted scheme</th><th className={th}>Venture capital scheme</th></tr></thead>
        <tbody>
          <tr><td className={th}>Who can invest</td><td className={td}>Accredited investors, or investors putting in at least USD 150,000</td><td className={td}>Investors putting in at least USD 250,000</td></tr>
          <tr><td className={th}>Fund manager's own staff</td><td className={td}>USD 40,000</td><td className={td}>USD 60,000</td></tr>
          <tr><td className={th}>Maximum investors</td><td className={td}>1,000</td><td className={td}>50</td></tr>
          <tr><td className={th}>Structure</td><td className={td}>Open-ended or close-ended</td><td className={td}>Close-ended, minimum 3 years</td></tr>
          <tr><td className={th}>Minimum scheme size</td><td className={td}>USD 3 million</td><td className={td}>USD 3 million</td></tr>
          <tr><td className={th}>How it is offered</td><td className={td}>Private placement</td><td className={td}>Private placement</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3 text-sm`}>
      Source: IFSCA (Fund Management) Regulations, 2025, regulations 2(1), 20, 21, 32 and 35, and IFSCA's press release of 19 February 2025. For comparison, GIFT City portfolio management services need USD 75,000. All GIFT City minimums are on <Link to="/gift-city-minimum-investment" className={a}>GIFT City minimum investment</Link>.
    </p>

    <h2 className={h2}>Paying for a GIFT City AIF from India</h2>
    <p className={p}>
      Resident Indians pay for GIFT City investments under the RBI's Liberalised Remittance Scheme, which has an annual limit and tax collected at source on larger remittances. The current limit and TCS rules are on <Link to="/insights/lrs-tcs-gift-city" className={a}>LRS and TCS for GIFT City</Link>.
    </p>

    <h3 className="font-heading font-semibold text-lg text-primary mt-10 mb-2">Read next</h3>
    <ul className={ul}>
      <li><Link to="/what-is-aif" className={a}>What is an AIF?</Link> Categories and key SEBI rules.</li>
      <li><Link to="/aif-taxation" className={a}>AIF taxation in India</Link>: how each category is taxed.</li>
      <li><Link to="/gift-city-aif" className={a}>GIFT City AIF explained</Link>: restricted and venture capital schemes.</li>
    </ul>
  </GuidePage>
);

export default AifMinimumInvestment;
