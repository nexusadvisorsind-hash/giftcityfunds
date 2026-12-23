import { Link } from "react-router-dom";
import { GuidePage, h2, h3, p, a, ul, type Faq } from "@/components/GuidePage";
import { FlowSteps } from "@/components/Diagrams";
import MoneyMap from "@/components/MoneyMap";
import { FundDirectory } from "@/components/FundDirectory";
import { FundAlerts } from "@/components/FundAlerts";
import { CHANGES, CHANGES_SINCE } from "@/data/changes";
import { LOW_MIN, HIGH_MIN, FUNDS_LAST_CHECKED as LAST_CHECKED, FUND_COUNT, HOUSE_COUNT, fundPath } from "@/data/funds";

const ALL = LOW_MIN;
const HOUSES = Array.from(new Set(ALL.map((f) => f.house))).sort();
const OUTBOUND_RES = LOW_MIN.filter((f) => f.direction === "Outbound" && f.residents);
const INBOUND_NRI = LOW_MIN.filter((f) => f.direction === "Inbound" && f.nri);

const faqs: Faq[] = [
  { q: "How many GIFT City funds are there?", a: "IFSCA data showed 401 funds and schemes run by 235 fund management entities at 30 June 2026. Only 14 of them were authorised retail schemes; most are AIFs and restricted schemes for institutions and wealthy investors. This page lists the retail funds that fund houses have made public; AIFs and restricted schemes are recorded separately on our GIFT City AIF list." },
  { q: "What is the minimum investment in GIFT City funds?", a: "It depends on the fund. Some retail schemes start at USD 500, including ABSL's two funds, PPFAS's S&P 500 and Nasdaq 100 funds and Tata India Dynamic Equity Fund. Many others start at USD 5,000. AIFs and restricted schemes are offered only by private placement, so we do not publish their minimums." },
  { q: "Which GIFT City funds can resident Indians invest in?", a: "Outbound funds that accept investment under LRS, such as those from ABSL, DSP, Edelweiss, HDFC, JioBlackRock, Marcellus and PPFAS listed on this page. Many inbound funds are for NRIs and foreign investors only. Use the Resident Indians filter above, and confirm eligibility in the offer document." },
  { q: "What is the difference between inbound and outbound GIFT City funds?", a: "Inbound funds collect money in foreign currency and invest it in India; they are mainly used by NRIs and foreign investors. Outbound funds invest outside India, in US or global markets, and are used by resident Indians under LRS as well as NRIs." },
  { q: "Does Parag Parikh (PPFAS) have a GIFT City fund?", a: "Yes. PPFAS Alternate Asset Managers IFSC runs the Parag Parikh IFSC S&P 500 Fund of Fund and Nasdaq 100 Fund of Fund for resident Indians under LRS, with a USD 500 minimum since 25 August 2026. A Parag Parikh India Flexi Cap Fund for NRIs is listed as coming soon." },
  { q: "Do DSP and HDFC have GIFT City funds?", a: "Yes. DSP and HDFC each run retail outbound funds for resident Indians, listed on this page. Several other fund houses run only restricted schemes or AIFs in GIFT City, which are offered only by private placement and recorded factually on our GIFT City AIF list." },
  { q: "Do Edelweiss, Sundaram, Marcellus and Tata have GIFT City funds?", a: "Yes. Edelweiss has the Greater China Equity Fund and US Technology Equity Fund for residents and NRIs; Marcellus has the Global Equities Fund for residents; Sundaram has the Sundaram India Mid Cap GIFT fund and Tata the Tata India Dynamic Equity Fund, both for NRIs and foreign investors. Details and sources are in the table." },
  { q: "Which AMCs have GIFT City funds?", a: `Fund houses and managers on this page: ${HOUSES.join(", ")}. Each operates through an IFSCA-registered entity. Check the fund house's website for the schemes currently open.` },
  { q: "Which are the best funds in GIFT City?", a: "There is no single best fund. Suitability depends on your residence, currency, tax position and goals, so this page lists funds factually and does not rank them or show performance. Read each scheme's offer document." },
  { q: "Which are the best GIFT City funds for NRIs?", a: "There is no single best fund; suitability depends on your residence, currency, tax position and goals. Note that some funds exclude US or Canadian residents. This page lists funds factually and does not rank them. Read each scheme's offer document." },
  { q: "Why don't you show returns or NAVs?", a: "Short histories in a new market can mislead, and returns shown without context are not a basis for a decision. Each fund house publishes NAVs and factsheets on its own website, linked here." },
];

const FundList = () => {
  return (
    <GuidePage
      path="/gift-city-fund-list"
      headline="GIFT City Mutual Funds List 2026: Retail Funds, AMCs and Fund Houses"
      seoTitle={`GIFT City Mutual Funds List 2026: ${FUND_COUNT} Funds from ${HOUSE_COUNT} AMCs`}
      description={`GIFT City mutual funds list: ${FUND_COUNT} funds from ${HOUSE_COUNT} fund houses, including PPFAS, HDFC, DSP and Tata, with minimums, who can invest and a source for each.`}
      crumb="GIFT City Fund List"
      datePublished="2026-10-08"
      dateModified="2026-12-09"
      reviewed={`Last checked ${LAST_CHECKED}`}
      faqs={faqs}
      sources={["ifscaDirectory", "ifsca", "amfi"]}
      extraSchema={[
        {
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "GIFT City funds list",
          description: `${FUND_COUNT} GIFT City (IFSC) funds from ${HOUSE_COUNT} fund houses: fund house, direction, type, minimum investment, who can invest, expense ratio and exit load where published, and a source for each. Facts only; no NAVs, returns or rankings.`,
          url: "https://giftcityfunds.in/gift-city-fund-list",
          keywords: ["GIFT City funds", "IFSC funds", "GIFT City mutual funds", "IFSCA"],
          creator: { "@type": "Organization", name: "GIFT City Funds", url: "https://giftcityfunds.in/" },
          dateModified: "2026-11-26",
          isAccessibleForFree: true,
          license: "https://creativecommons.org/licenses/by/4.0/",
          spatialCoverage: "GIFT IFSC, Gandhinagar, India",
          distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: "https://giftcityfunds.in/gift-city-funds.csv" }],
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "GIFT City funds",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: ALL.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: `${f.scheme} (${f.house})`, url: fundPath(f) ? `https://giftcityfunds.in${fundPath(f)}` : f.source.url })),
        },
      ]}
    >
      <p className={p}>
        <strong className="text-primary">The short answer.</strong> We list {FUND_COUNT} retail GIFT City funds (IFSC mutual funds and feeder funds) from {HOUSE_COUNT} fund houses that have made them public. AIFs and restricted schemes, which can be offered only by private placement, are recorded separately on the <Link to="/gift-city-aif-list" className={a}>GIFT City AIF list</Link>. Some invest in India for NRIs and foreign investors (<em>inbound</em>); others invest abroad for resident Indians under LRS (<em>outbound</em>). Retail funds start from USD 500 to USD 10,000; AIFs usually need USD 150,000. Below is every fund we could confirm, with its minimum, who can invest and a source. If you're new to the topic, read our overview of <Link to="/" className="text-secondary hover:underline">GIFT City funds</Link> first.
      </p>

      <h2 className={h2}>GIFT City mutual funds and AMC list</h2>
      <p className="font-body text-sm text-foreground-muted">Every fund we could confirm, with its minimum and who can invest. Search, filter, or switch to the table for full details and sources. Not exhaustive and not a ranking.</p>
      <FundDirectory />
      <p className="mt-4 font-body text-sm">
        <a href="/gift-city-funds.csv" download className="font-semibold text-secondary underline underline-offset-2">Download this list (CSV)</a>
        <span className="text-foreground-muted"> · Free to use with a link to this page. Blank cells mean not published or not confirmed.</span>
      </p>

      <h2 className={h2}>What changed</h2>
      <p className="font-body text-sm text-foreground-muted">Changes to this list, newest first. Recorded since {CHANGES_SINCE}.</p>
      <ul className={ul}>
        {CHANGES.map((c, i) => (
          <li key={i}>
            <strong className="text-primary">{new Date(c.date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}:</strong> {c.text}
            {c.link && <> <Link to={c.link[0]} className={a}>{c.link[1]}</Link></>}
          </li>
        ))}
      </ul>

      <FundAlerts source="fund_list" className="my-8" />

      <h2 className={h2}>Inbound vs outbound in one picture</h2>
      <MoneyMap className="my-8" />


      <p className={p + " mt-4"}>
        Fund house guides: <Link to="/parag-parikh-gift-city-fund" className={a}>Parag Parikh</Link> · <Link to="/hdfc-gift-city-funds" className={a}>HDFC</Link> · <Link to="/gift-city-fund/dsp-global-equity-fund" className={a}>DSP</Link> · <Link to="/gift-city-fund/tata-india-dynamic-equity-fund" className={a}>Tata</Link>. Or <Link to="/gift-city-fund-compare" className={a}>compare funds side by side</Link>.
      </p>

      <h2 className={h2}>GIFT City outbound funds list for resident Indians</h2>
      <p className={p}>
        Outbound funds invest outside India. Resident Indians invest under LRS (up to USD 250,000 a year; TCS above ₹10 lakh). They are not subject to the SEBI overseas limit that has made many Indian international mutual funds <Link to="/gift-city-vs-international-mutual-funds" className={a}>pause new money</Link>. Lower-minimum outbound funds on this page:
      </p>
      <div className="mt-3 space-y-4">
        {OUTBOUND_RES.map((f) => (
          <div key={f.scheme}>
            <h3 className="font-heading font-semibold text-lg text-primary">{fundPath(f) ? <Link to={fundPath(f)!} className="hover:underline">{f.scheme}</Link> : f.scheme}</h3>
            <p className="font-body text-foreground-muted leading-relaxed">{f.house}. Invests in: {f.invests}. Minimum: {f.minimum}. <a href={f.source.url} target="_blank" rel="noopener noreferrer" className={a}>Source</a></p>
          </div>
        ))}
      </div>
      <p className="font-body text-sm text-foreground-muted mt-3">
        See <Link to="/gift-city-funds-for-resident-indians" className={a}>GIFT City for resident Indians</Link> and the <Link to="/insights/lrs-tcs-gift-city#calculator" className={a}>TCS calculator</Link>.
      </p>

      <h2 className={h2}>GIFT City inbound funds for NRIs</h2>
      <p className={p}>
        Inbound funds invest in Indian markets in US Dollars, mostly by feeding into a fund house's Indian mutual fund. Lower-minimum inbound funds on this page:
      </p>
      <div className="mt-3 space-y-4">
        {INBOUND_NRI.map((f) => (
          <div key={f.scheme}>
            <h3 className="font-heading font-semibold text-lg text-primary">{fundPath(f) ? <Link to={fundPath(f)!} className="hover:underline">{f.scheme}</Link> : f.scheme}</h3>
            <p className="font-body text-foreground-muted leading-relaxed">{f.house}. Invests in: {f.invests}. Minimum: {f.minimum}. Who can invest: {f.who}. <a href={f.source.url} target="_blank" rel="noopener noreferrer" className={a}>Source</a></p>
          </div>
        ))}
      </div>
      <p className="font-body text-sm text-foreground-muted mt-3">
        US and Canadian residents: several funds do not accept you. Check before applying, and read <Link to="/insights/pfic-explained" className={a}>PFIC explained</Link> if you are a US person. More in <Link to="/gift-city-funds-for-nri" className={a}>GIFT City for NRIs</Link>.
      </p>

      <h2 className={h2}>How to check any GIFT City fund yourself</h2>
      <FlowSteps
        caption="Five checks that take about ten minutes."
        steps={[
          { title: "Find the FME", sub: "Legal name in the offer document" },
          { title: "Verify with IFSCA", sub: "Directory of regulated entities" },
          { title: "Confirm scheme type", sub: "Retail or restricted; your eligibility" },
          { title: "Read costs and exit terms", sub: "Fees, exit load, lock-in" },
          { title: "Check your tax", sub: "India and your country of residence" },
        ]}
      />

      <h3 className={h3}>Questions to ask the fund house</h3>
      <ul className={ul}>
        <li>Is the scheme open to my residential status and country (some exclude US and Canadian residents)?</li>
        <li>What is the minimum first investment, and are additional lump-sum investments accepted? (There is <Link to="/gift-city-sip" className={a}>no SIP in GIFT City</Link>.)</li>
        <li>Is it a feeder fund, and what are the total costs including the underlying fund?</li>
        <li>How are redemptions paid, and how long do they take?</li>
      </ul>
      <p className={p + " mt-4"}>
        New to the structures? Start with <Link to="/funds-explained" className={a}>types of GIFT City funds</Link> or check <Link to="/gift-city-fund-checklist" className={a}>which funds and limits apply to you</Link>.
      </p>
    </GuidePage>
  );
};

export default FundList;
