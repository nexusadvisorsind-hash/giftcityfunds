import { Link } from "react-router-dom";
import { List, Route } from "lucide-react";
import { FUND_COUNT, HOUSE_COUNT } from "@/data/funds";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP = "https://wa.me/919537533533?text=" + encodeURIComponent("Hi Anup, I have a question about GIFT City funds.");

/** The three choices under the home hero. Every card has the same five rows so they line up. */
const HeroCards = ({ onStart, onTax }: { onStart: () => void; onTax: () => void }) => {
  const blue = "flex flex-col rounded-2xl border border-[#cddbff] bg-gradient-to-b from-[#f3f7ff] to-white p-6 text-left";
  const icon = "flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-secondary text-white";
  const stats = "grid grid-cols-3 overflow-hidden rounded-xl";
  const stat = "px-3 py-2.5";
  const btn = "inline-flex w-full items-center justify-center rounded-xl px-5 py-3.5 font-body text-base font-semibold";
  const lnk = "self-center font-body text-sm font-semibold underline underline-offset-4";
  return (
    <div className="mx-auto mt-14 md:mt-16 grid w-full max-w-6xl gap-5 md:grid-cols-3 md:[grid-template-rows:repeat(5,auto)] text-left">
      <article className={`${blue} md:grid md:[grid-template-rows:subgrid] md:row-span-5 gap-4`}>
        <header className="flex items-center gap-3.5">
          <span className={icon} aria-hidden><List className="h-5 w-5" /></span>
          <div><h2 className="font-heading text-xl font-bold text-primary leading-tight">All {FUND_COUNT} GIFT City funds</h2><p className="font-body text-sm text-foreground-muted">Fund list</p></div>
        </header>
        <p className="font-body text-[15px] leading-relaxed text-foreground-muted">Every retail fund in one list, with who can invest, the minimum and whether it invests abroad or in India.</p>
        <dl className={`${stats} bg-[#eaf0ff] divide-x divide-[#cddbff]`}>
          <div className={stat}><dt className="text-xs text-foreground-muted">Funds</dt><dd className="font-heading text-base font-bold text-primary">{FUND_COUNT}</dd></div>
          <div className={stat}><dt className="text-xs text-foreground-muted">Fund houses</dt><dd className="font-heading text-base font-bold text-primary">{HOUSE_COUNT}</dd></div>
          <div className={stat}><dt className="text-xs text-foreground-muted">From</dt><dd className="font-heading text-base font-bold text-primary whitespace-nowrap">USD 500</dd></div>
        </dl>
        <a href="#fund-finder" className={`${btn} self-end bg-secondary text-white hover:bg-secondary-hover`}>Browse {FUND_COUNT} funds</a>
        <Link to="/gift-city-funds-for-nri" className={`${lnk} text-secondary`}>Or filter by where you live</Link>
      </article>

      <article className={`${blue} md:grid md:[grid-template-rows:subgrid] md:row-span-5 gap-4`}>
        <header className="flex items-center gap-3.5">
          <span className={icon} aria-hidden><Route className="h-5 w-5" /></span>
          <div><h2 className="font-heading text-xl font-bold text-primary leading-tight">Try a sample journey</h2><p className="font-body text-sm text-foreground-muted">Practice run</p></div>
        </header>
        <p className="font-body text-[15px] leading-relaxed text-foreground-muted">Pick a sample fund, fill a KYC form, send the money, then sell and see the tax. No real money moves.</p>
        <dl className={`${stats} bg-[#eaf0ff] divide-x divide-[#cddbff]`}>
          <div className={stat}><dt className="text-xs text-foreground-muted">Stops</dt><dd className="font-heading text-base font-bold text-primary">8</dd></div>
          <div className={stat}><dt className="text-xs text-foreground-muted">Takes</dt><dd className="font-heading text-base font-bold text-primary">3 min</dd></div>
          <div className={stat}><dt className="text-xs text-foreground-muted">Currency</dt><dd className="font-heading text-base font-bold text-primary">₹ or $</dd></div>
        </dl>
        <button type="button" onClick={() => { trackEvent("practice_start", { from: "home_card" }); onStart(); }} className={`${btn} self-end bg-secondary text-white hover:bg-secondary-hover`}>Start the practice run</button>
        <button type="button" onClick={() => { trackEvent("practice_start", { from: "home_tax_link" }); onTax(); }} className={`${lnk} text-secondary`}>Or jump straight to the tax</button>
      </article>

      <article className="flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white md:grid md:[grid-template-rows:subgrid] md:row-span-5">
        <header className="flex items-center gap-3.5">
          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8fb0ff] to-[#25d366] font-heading font-extrabold text-ink" aria-hidden>AV</span>
          <div><h2 className="font-heading text-xl font-bold text-white leading-tight">Talk to Anup</h2><p className="font-body text-sm text-[#aebbd6]">AMFI-registered MFD, ARN 106715</p></div>
        </header>
        <p className="font-body text-[15px] leading-relaxed text-[#aebbd6]">Questions on your own case, the forms, or a fund's offer document? Message him or ask for a call.</p>
        <dl className={`${stats} bg-[#16264a] divide-x divide-[#2a3b62]`}>
          <div className={stat}><dt className="text-xs text-[#aebbd6]">Message</dt><dd className="font-heading text-base font-bold">WhatsApp</dd></div>
          <div className={stat}><dt className="text-xs text-[#aebbd6]">Speak</dt><dd className="font-heading text-base font-bold whitespace-nowrap">Phone call</dd></div>
          <div className={stat}><dt className="text-xs text-[#aebbd6]">Write</dt><dd className="font-heading text-base font-bold">Email</dd></div>
        </dl>
        <div className="grid grid-cols-2 gap-2.5 self-end">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click", { from: "home_card" })} className={`${btn} whitespace-nowrap bg-[#25d366] px-2 text-ink hover:bg-[#1fbd5a]`}>WhatsApp</a>
          <Link to="/contact" className={`${btn} whitespace-nowrap border-[1.5px] border-[#8ea0c6] px-2 text-white hover:bg-white/10`}>Request a call</Link>
        </div>
        <a href="mailto:info@giftcityfunds.in" className={`${lnk} text-[#cfe0ff]`}>Or email info@giftcityfunds.in</a>
      </article>
    </div>
  );
};

export default HeroCards;
