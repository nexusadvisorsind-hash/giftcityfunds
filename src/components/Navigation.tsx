import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SiteSearch } from "@/components/SiteSearch";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const learnItems = [
    { label: "What Is GIFT City", path: "/what-is-gift-city", ariaLabel: "What is GIFT City and IFSC" },
    { label: "Funds Explained", path: "/funds-explained", ariaLabel: "GIFT City fund structures explained" },
    { label: "GIFT City AIF", path: "/gift-city-aif", ariaLabel: "GIFT City alternative investment funds" },
    { label: "GIFT City PMS", path: "/gift-city-pms", ariaLabel: "GIFT City portfolio management services" },
    { label: "Feeder Funds", path: "/gift-city-feeder-funds", ariaLabel: "GIFT City feeder funds" },
    { label: "Minimums & Limits", path: "/gift-city-minimum-investment", ariaLabel: "GIFT City minimum investment amounts" },
    { label: "Who It's For", path: "/who-its-for", ariaLabel: "Who invests in GIFT City funds" },
    { label: "Taxation", path: "/taxation", ariaLabel: "Taxation and regulatory framework" },
    { label: "How to Invest", path: "/how-to-invest", ariaLabel: "How to invest in GIFT City funds" },
    { label: "vs Mutual Funds", path: "/gift-city-funds-vs-mutual-funds", ariaLabel: "GIFT City funds compared with regular Indian mutual funds" },
    { label: "Risks", path: "/gift-city-funds-risks", ariaLabel: "Risks of GIFT City funds" },
    { label: "For OCIs", path: "/gift-city-funds-for-oci", ariaLabel: "GIFT City funds for OCI cardholders" },
    { label: "For Resident Indians", path: "/gift-city-funds-for-resident-indians", ariaLabel: "GIFT City funds for resident Indians" },
    { label: "Invest Abroad from India", path: "/invest-abroad-from-india", ariaLabel: "Ways to invest abroad from India compared" },
    { label: "NRIs in the UAE", path: "/gift-city-funds-for-uae-nris", ariaLabel: "GIFT City funds for UAE NRIs" },
    { label: "NRIs in Saudi, Qatar, Kuwait, Bahrain, Oman", path: "/gift-city-funds-for-gulf-nris", ariaLabel: "GIFT City funds for Gulf NRIs" },
    { label: "NRIs in the UK", path: "/gift-city-funds-for-uk-nris", ariaLabel: "GIFT City funds for UK NRIs" },
    { label: "NRIs in the US", path: "/gift-city-funds-for-us-nris", ariaLabel: "GIFT City funds for US NRIs" },
    { label: "NRIs in Singapore", path: "/gift-city-funds-for-singapore-nris", ariaLabel: "GIFT City funds for Singapore NRIs" },
    { label: "NRIs in Canada", path: "/gift-city-funds-for-canada-nris", ariaLabel: "GIFT City funds for Canada NRIs" },
    { label: "vs International Funds", path: "/gift-city-vs-international-mutual-funds", ariaLabel: "GIFT City funds compared with international mutual funds" },
    { label: "Is there a SIP?", path: "/gift-city-sip", ariaLabel: "Is there a SIP in GIFT City funds? No; how lump-sum investing works" },
    { label: "US Stocks & ETFs", path: "/gift-city-us-stocks-etfs", ariaLabel: "US stocks and ETFs through GIFT City" },
    { label: "Bonds", path: "/gift-city-bonds", ariaLabel: "Bonds listed in GIFT City" },
    { label: "Insurance", path: "/gift-city-insurance", ariaLabel: "GIFT City dollar insurance for NRIs" },
    { label: "Redemption", path: "/gift-city-redemption-repatriation", ariaLabel: "Redeeming and repatriating GIFT City investments" },
    { label: "Moving Country", path: "/gift-city-moving-country", ariaLabel: "What happens to GIFT City investments when you move country" },
    { label: "Pros and Cons", path: "/gift-city-funds-pros-and-cons", ariaLabel: "Pros and cons of GIFT City funds" },
    { label: "What Is IFSCA", path: "/what-is-ifsca", ariaLabel: "What is IFSCA, the GIFT City regulator" },
    { label: "vs Singapore, Dubai, Mauritius", path: "/gift-city-vs-singapore-dubai", ariaLabel: "GIFT City compared with Singapore, Dubai and Mauritius" },
    { label: "GIFT Nifty & Exchanges", path: "/gift-city-markets-gift-nifty", ariaLabel: "GIFT Nifty and GIFT City stock exchanges" },
    { label: "Family Offices & FPIs", path: "/gift-city-family-office-fpi", ariaLabel: "Family offices, FPIs and wealth management in GIFT City" },
    { label: "Banks & Business Setup", path: "/gift-city-banks-and-business-setup", ariaLabel: "Banks in GIFT City and business setup" },
    { label: "GIFT City Guide", path: "/gift-city-guide", ariaLabel: "GIFT City guide: location, connectivity and living" },
  ];

  const toolItems = [
    { label: "Fund List", path: "/gift-city-fund-list", ariaLabel: "List of GIFT City fund houses, inbound and outbound" },
    { label: "Outbound Funds", path: "/gift-city-outbound-funds", ariaLabel: "GIFT City outbound funds that invest outside India" },
    { label: "Inbound Funds", path: "/gift-city-inbound-funds", ariaLabel: "GIFT City inbound funds that invest in India" },
    { label: "Compare Funds", path: "/gift-city-fund-compare", ariaLabel: "Compare GIFT City funds side by side" },
    { label: "GIFT City in Numbers", path: "/gift-city-in-numbers", ariaLabel: "GIFT City statistics with sources" },
    { label: "USD vs INR Calculator", path: "/usd-vs-inr-calculator", ariaLabel: "Dollar versus rupee currency calculator" },
    { label: "Fund Checklist", path: "/gift-city-fund-checklist", ariaLabel: "Check which GIFT City fund types and limits apply to you" },
    { label: "TCS Calculator", path: "/insights/lrs-tcs-gift-city#calculator", ariaLabel: "TCS on foreign remittance calculator" },
    { label: "Document Checklist", path: "/gift-city-document-checklist", ariaLabel: "Build your GIFT City KYC document checklist" },
    { label: "Latest News", path: "/gift-city-news", ariaLabel: "Latest GIFT City news for investors" },
    { label: "Rule Changes", path: "/gift-city-rules-updates", ariaLabel: "Dated log of GIFT City rule changes" },
    { label: "Glossary", path: "/gift-city-glossary", ariaLabel: "GIFT City glossary of terms" },
  ];

  const navItems = [
    { label: "Home", path: "/", ariaLabel: "Navigate to Home page" },
    { label: "For NRIs", path: "/gift-city-funds-for-nri", ariaLabel: "GIFT City funds for NRIs, country by country" },
    { label: "FAQs", path: "/faqs", ariaLabel: "Frequently asked questions" },
    { label: "Insights", path: "/insights", ariaLabel: "GIFT City insights and articles" },
    { label: "About", path: "/about", ariaLabel: "About the contributor Anup Vatyani" },
  ];

  const searchPages = [...toolItems, ...learnItems, ...navItems.slice(1)].filter((i) => !i.path.includes("#"));
  const isActive = (path: string) => location.pathname === path;
  const learnActive = learnItems.some((i) => i.path === location.pathname);
  const toolsActive = toolItems.some((i) => i.path === location.pathname);

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-40 text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" aria-label="GIFT City Funds Home">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-ink">
              <span className="font-heading font-extrabold text-base text-white">G</span>
            </div>
            <span className="font-heading font-bold text-base md:text-lg text-primary leading-tight tracking-tight whitespace-nowrap">
              GIFT City <span className="text-secondary">Funds</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 whitespace-nowrap">
            <Link
              to="/"
              aria-label="Navigate to Home page"
              className={`font-body text-sm font-medium whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-primary hover:bg-accent ${
                isActive("/") ? "text-primary bg-accent shadow-[inset_0_-2px_0_#059669]" : "text-slate-600"
              }`}
            >
              Home
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`inline-flex items-center gap-1 font-body text-sm font-medium whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-primary hover:bg-accent focus:outline-none ${
                  learnActive ? "text-primary bg-accent shadow-[inset_0_-2px_0_#059669]" : "text-slate-600"
                }`}
              >
                Learn <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {learnItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link to={item.path} aria-label={item.ariaLabel} className="w-full cursor-pointer">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`inline-flex items-center gap-1 font-body text-sm font-medium whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-primary hover:bg-accent focus:outline-none ${
                  toolsActive ? "text-primary bg-accent shadow-[inset_0_-2px_0_#059669]" : "text-slate-600"
                }`}
              >
                Tools <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                {toolItems.map((item) => (
                  <DropdownMenuItem key={item.path} asChild>
                    <Link to={item.path} aria-label={item.ariaLabel} className="w-full cursor-pointer">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {navItems.filter((i) => i.path !== "/").map((item) => (
              <Link
                key={item.path}
                to={item.path}
                aria-label={item.ariaLabel}
                className={`font-body text-sm font-medium whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-primary hover:bg-accent ${
                  isActive(item.path) ? "text-primary bg-accent shadow-[inset_0_-2px_0_#059669]" : "text-slate-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <SiteSearch pages={searchPages} className="ml-3 hidden xl:block w-52" />
            <Link
              to="/contact"
              className="ml-3 inline-flex items-center rounded-lg bg-secondary px-4 py-2.5 font-body text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-secondary-hover"
            >
              Talk to Anup
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-primary hover:bg-accent hover:text-primary"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-3 pb-3 space-y-1 bg-white border-t border-border">
              <SiteSearch pages={searchPages} onPick={() => setIsOpen(false)} className="mx-1 mb-2" />
              {[navItems[0], ...toolItems, ...learnItems, ...navItems.slice(1)].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-label={item.ariaLabel}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-corporate ${
                    isActive(item.path)
                      ? "text-primary bg-accent"
                      : "text-slate-600 hover:text-primary hover:bg-accent"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block mx-3 mt-2 text-center rounded-lg bg-secondary px-4 py-2.5 font-body text-base font-semibold text-white"
              >
                Talk to Anup
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;