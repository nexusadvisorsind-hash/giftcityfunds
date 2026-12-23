import { Link } from "react-router-dom";
import { GuidePage, h2, p, a, ul, table, th, td, type Faq } from "@/components/GuidePage";
import { AifNotice } from "@/components/AifNotice";

const faqs: Faq[] = [
  { q: "How are Category I and II AIFs taxed?", a: "They have pass-through status. Income other than business income is exempt in the fund's hands and taxed in the investor's hands, as if the investor had made the investment directly. Business income is taxed at the fund level and is exempt for the investor." },
  { q: "How is a Category III AIF taxed?", a: "Category III AIFs do not have pass-through status. The Income Tax Department notes that this can make both the fund and its investors liable to tax. How much tax arises depends on how the fund is set up; its placement memorandum explains this." },
  { q: "What does pass-through mean?", a: "The fund acts as a channel. Its income keeps its character, such as capital gains, interest or dividends, and is taxed in each investor's hands at the rates that apply to that investor." },
  { q: "Can AIF losses be set off by the investor?", a: "Business losses cannot be passed to investors; they stay with the fund. Other losses can be passed through, unless the investor has held the units for less than 12 months." },
  { q: "Which section of the Income-tax Act covers AIFs?", a: "Under the Income-tax Act, 1961, the pass-through rules were in Section 115UB, with fund-level exemptions in Sections 10(23FBA) and 10(23FBB). Under the Income-tax Act, 2025, tax on the income of an investment fund and its unit holders is covered by Section 224." },
  { q: "What document shows my AIF income for my tax return?", a: "A Category I or II AIF reports income distributed to investors in Form 64C, given to the investor, and Form 64D, filed with the tax department." },
];

const AifTaxation = () => (
  <GuidePage
    path="/aif-taxation"
    headline="AIF Taxation in India: How Category I, II and III AIFs Are Taxed"
    seoTitle="AIF Taxation in India: Category I, II & III and GIFT City"
    description="AIF taxation in India: Category I and II are pass-through, so most income is taxed in your hands; Category III is not. Plus GIFT City AIF tax benefits."
    crumb="AIF Taxation"
    datePublished="2026-12-21"
    reviewed="Last reviewed December 2026"
    notice={AifNotice}
    hideContact
    faqs={faqs}
    sources={["itPassThrough", "itSection224", "incomeTax", "sebiAifRegs"]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> <strong className="text-primary">Category I and II AIFs are "pass-through"</strong>: apart from business income, the fund does not pay tax, and you are taxed on your share as if you had invested directly. <strong className="text-primary">Category III AIFs are not pass-through</strong>, so tax can arise in the fund as well as for investors. This page explains the general rules; your own tax depends on your income, residence and the fund's structure.
    </p>

    <h2 className={h2}>Taxation of AIF by category</h2>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}><caption className="sr-only">AIF tax treatment by category</caption>
        <thead><tr><th className={th}></th><th className={th}>Category I and II</th><th className={th}>Category III</th></tr></thead>
        <tbody>
          <tr><td className={th}>Pass-through status</td><td className={td}>Yes</td><td className={td}>No</td></tr>
          <tr><td className={th}>Income other than business income</td><td className={td}>Exempt for the fund; taxed in the investor's hands at the rates that apply to the investor</td><td className={td}>Can be taxed at the fund level and for investors, depending on structure</td></tr>
          <tr><td className={th}>Business income</td><td className={td}>Taxed at the fund level; exempt for the investor</td><td className={td}>Depends on structure</td></tr>
          <tr><td className={th}>Losses</td><td className={td}>Business losses stay with the fund; other losses pass through unless units were held for under 12 months</td><td className={td}>Depends on structure</td></tr>
          <tr><td className={th}>Reporting to investors</td><td className={td}>Form 64C to investors; Form 64D to the tax department</td><td className={td}>As set out by the fund</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3 text-sm`}>Source: Income Tax Department, "Pass-through income".</p>
    <p className={`${p} mt-4`}>
      <strong className="text-primary">Category III AIF taxation</strong> works differently because there is no pass-through. The Income Tax Department notes that both the fund and its investors can be liable to tax, so the fund's legal structure, explained in its placement memorandum, decides the outcome.
    </p>

    <h2 className={h2}>What pass-through means in practice</h2>
    <ul className={ul}>
      <li>The fund's income keeps its character. Capital gains stay capital gains, interest stays interest and dividends stay dividends.</li>
      <li>Each investor reports their share in their own return and pays tax at the rates that apply to them.</li>
      <li>The fund itself pays tax only on business income, and investors are not taxed again on that income.</li>
    </ul>

    <h2 className={h2}>Which law applies</h2>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}><caption className="sr-only">Income-tax Act sections for AIFs</caption>
        <thead><tr><th className={th}>Topic</th><th className={th}>Income-tax Act, 1961</th><th className={th}>Income-tax Act, 2025</th></tr></thead>
        <tbody>
          <tr><td className={th}>Tax on income of an investment fund and its unit holders</td><td className={td}>Section 115UB</td><td className={td}>Section 224</td></tr>
          <tr><td className={th}>Fund-level exemption for non-business income</td><td className={td}>Section 10(23FBA)</td><td className={td}>Covered within the 2025 Act</td></tr>
          <tr><td className={th}>Investor exemption for business income taxed in the fund</td><td className={td}>Section 10(23FBB)</td><td className={td}>Covered within the 2025 Act</td></tr>
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3`}>
      Section 224 of the 2025 Act defines an "investment fund" as a fund set up in India that holds a certificate as a Category I or Category II AIF under SEBI's AIF Regulations or IFSCA's fund management regulations.
    </p>

    <h2 className={h2}>GIFT City AIF tax benefits</h2>
    <p className={p}>
      GIFT City has its own tax incentives. The Income Tax Department notes that specified Category III AIFs located in an IFSC receive exemptions under Sections 10(4D), 10(23FF) and 10(23FBC) of the 1961 Act. Whether a fund qualifies, and what that means for you, depends on the fund and on where you are tax resident. The wider picture is on <Link to="/taxation" className={a}>regulation and taxation of GIFT City funds</Link>, and country-by-country notes are on <Link to="/gift-city-funds-for-nri" className={a}>NRI tax by country</Link>.
    </p>

    <h2 className={h2}>Before you rely on any of this</h2>
    <ul className={ul}>
      <li>Read the tax section of the scheme's placement memorandum.</li>
      <li>Keep Form 64C from the fund for your return.</li>
      <li>If you live outside India, your home country may also tax the income; ask a tax professional there.</li>
      <li>Speak to a chartered accountant for your own situation. This page is general information, not tax advice.</li>
    </ul>

    <h3 className="font-heading font-semibold text-lg text-primary mt-10 mb-2">Read next</h3>
    <ul className={ul}>
      <li><Link to="/what-is-aif" className={a}>What is an AIF?</Link> Categories and key SEBI rules.</li>
      <li><Link to="/aif-minimum-investment" className={a}>AIF minimum investment</Link> and who is an accredited investor.</li>
      <li><Link to="/gift-city-aif" className={a}>GIFT City AIF explained</Link>.</li>
    </ul>
  </GuidePage>
);

export default AifTaxation;
