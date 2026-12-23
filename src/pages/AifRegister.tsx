import { Link } from "react-router-dom";
import { GuidePage, h2, p, a, ul, table, th, td, type Faq } from "@/components/GuidePage";
import {
  REGISTER,
  REGISTER_COUNT,
  REGISTER_MANAGERS,
  FUNDS_LAST_CHECKED,
  fundName,
  registerType,
  registerNumber,
} from "@/data/funds";

// A factual register, not a product list. Restricted schemes and AIFs may be
// offered only by private placement, so this page never shows a minimum,
// "who can invest", a comparison or a contact prompt, and never links to a
// platform where the scheme can be bought.
const isMarketplace = (url: string) => /altport/i.test(url);

const sorted = [...REGISTER].sort((x, y) => x.house.localeCompare(y.house) || fundName(x).localeCompare(fundName(y)));

const faqs: Faq[] = [
  { q: "Is there a list of GIFT City AIFs?", a: `Yes. This page records ${REGISTER.length} AIF and restricted-scheme entries (${REGISTER_COUNT} schemes from ${REGISTER_MANAGERS} managers) that fund managers or the press have made public. It is a factual register, not an offer, and it does not show minimums or eligibility.` },
  { q: "How many AIFs are there in GIFT City?", a: "IFSCA data showed 401 funds and schemes run by 235 fund management entities at 30 June 2026, and only 14 of them were authorised retail schemes. Most GIFT City funds are therefore AIFs or restricted schemes, and most are not publicised." },
  { q: "Why does this list not show minimum investments?", a: "AIFs and restricted schemes may raise money only by private placement, not by public invitation. Publishing minimums and eligibility could read as an invitation to invest, so this register records only the scheme, its manager, its type and a public source." },
  { q: "How do I check whether a GIFT City AIF is registered?", a: "Search for the fund management entity in IFSCA's directory of regulated entities, and ask the manager for the placement memorandum, which carries the scheme's IFSCA registration details." },
  { q: "Can I invest in these schemes through giftcityfunds.in?", a: "No. This site does not offer, arrange or promote any AIF or restricted scheme. These schemes are offered only by private placement, directly by the fund manager, to investors who are eligible under its placement memorandum." },
];

const AifRegister = () => (
  <GuidePage
    path="/gift-city-aif-list"
    headline="GIFT City AIF List: A Factual Register of Restricted Schemes and AIFs"
    seoTitle="GIFT City AIF List 2026: Register of Restricted Schemes & AIFs"
    description={`A factual register of ${REGISTER_COUNT} GIFT City AIFs and restricted schemes from ${REGISTER_MANAGERS} managers: name, manager, type and public source. No offers or ratings.`}
    crumb="GIFT City AIF list"
    datePublished="2026-12-23"
    reviewed={`Last checked ${FUNDS_LAST_CHECKED}`}
    hideContact
    notice={
      <>
        <strong className="text-primary">A register, not an offer.</strong> This page only records facts that fund managers or the press have made public. It is not an offer, invitation or recommendation to invest in any scheme, and giftcityfunds.in does not arrange investments in them. AIFs and restricted schemes can be offered only by private placement, to eligible investors, through the fund manager's own placement memorandum. We do not show minimums, eligibility, performance or rankings.
      </>
    }
    faqs={faqs}
    sources={["ifscaDirectory", "ifscaFmRegsText", "ifscaFmRegs"]}
    extraSchema={[
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "GIFT City AIFs and restricted schemes (factual register)",
        numberOfItems: REGISTER.length,
        itemListElement: sorted.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: `${fundName(f)} (${f.house})` })),
      },
    ]}
  >
    <p className={p}>
      <strong className="text-primary">The short answer.</strong> Most GIFT City funds are AIFs or restricted schemes rather than retail funds. This GIFT City AIF list records <strong className="text-primary">{REGISTER_COUNT} schemes from {REGISTER_MANAGERS} managers</strong> that have been made public, with each scheme's manager, type and source, checked {FUNDS_LAST_CHECKED}. Retail funds with lower minimums are on the separate <Link to="/gift-city-fund-list" className={a}>GIFT City mutual funds list</Link>.
    </p>

    <h2 className={h2}>Register of GIFT City AIFs and restricted schemes</h2>
    <div tabIndex={0} role="region" aria-label="Table, scroll sideways to see more" className="overflow-x-auto">
      <table className={table}>
        <caption className="sr-only">GIFT City AIFs and restricted schemes</caption>
        <thead>
          <tr>
            <th className={th}>Scheme</th>
            <th className={th}>Manager</th>
            <th className={th}>Type (as published)</th>
            <th className={th}>Invests</th>
            <th className={th}>Public source</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((f) => (
            <tr key={f.scheme}>
              <td className={td}>
                <span className="font-medium text-primary">{fundName(f)}</span>
                {f.count && f.count > 1 ? <span className="block text-xs text-foreground-muted">{f.count} schemes</span> : null}
                {registerNumber(f) ? <span className="block text-xs text-foreground-muted">IFSCA registration {registerNumber(f)}</span> : null}
                {f.upcoming ? <span className="block text-xs text-foreground-muted">Announced, not yet open</span> : null}
              </td>
              <td className={td}>{f.house}</td>
              <td className={td}>{registerType(f)}</td>
              <td className={td}>{f.direction === "Inbound" ? "In India" : f.direction === "Outbound" ? "Outside India" : f.direction}</td>
              <td className={td}>
                {isMarketplace(f.source.url) ? (
                  <span>{f.source.label}</span>
                ) : (
                  <a href={f.source.url} target="_blank" rel="noopener noreferrer nofollow" className={a}>{f.source.label}</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className={`${p} mt-3 text-sm`}>
      "Type" is shown only where the manager or a published report states it. "Not published" means we could not find it stated. Investment platform listings are named but not linked.
    </p>

    <h2 className={h2}>How to verify an entry</h2>
    <ol className="list-decimal pl-6 space-y-2 font-body text-foreground-muted leading-relaxed">
      <li>Search for the manager in the <a href="https://ifsca.gov.in/DirectoryList" target="_blank" rel="noopener noreferrer" className={a}>IFSCA directory of regulated entities</a>.</li>
      <li>Ask the manager for the placement memorandum, which states the scheme's registration, type, terms and who is eligible.</li>
      <li>Pay only into the scheme's own account named in its documents.</li>
    </ol>

    <h2 className={h2}>What this register leaves out, and why</h2>
    <ul className={ul}>
      <li><strong className="text-primary">Minimums and eligibility:</strong> AIFs may raise money only by private placement, so we do not publish the terms that would read as an invitation to invest.</li>
      <li><strong className="text-primary">Performance and rankings:</strong> we do not show returns or rank any scheme.</li>
      <li><strong className="text-primary">Schemes that are not public:</strong> most GIFT City AIFs are never publicised. IFSCA counted 401 funds and schemes at 30 June 2026; this register covers only those made public.</li>
    </ul>

    <h2 className={h2}>Learn how AIFs work</h2>
    <ul className={ul}>
      <li><Link to="/what-is-aif" className={a}>What is an AIF?</Link> SEBI's three categories and the main rules.</li>
      <li><Link to="/gift-city-aif" className={a}>GIFT City AIF explained</Link>: restricted and venture capital schemes.</li>
      <li><Link to="/aif-minimum-investment" className={a}>AIF minimum investment</Link> and accredited investors, in general terms.</li>
      <li><Link to="/aif-taxation" className={a}>AIF taxation in India</Link>.</li>
    </ul>
  </GuidePage>
);

export default AifRegister;
