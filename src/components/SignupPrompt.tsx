import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { FundAlerts } from "@/components/FundAlerts";
import { trackEvent } from "@/lib/analytics";

const KEY = "gcf-signup-prompt";
const SKIP = ["/contact", "/admin", "/auth", "/privacy-policy", "/terms"];

/**
 * A small slide-in that offers the fund alert emails once per visitor, after
 * 45 seconds or 60% of a page. Never full-screen (Google penalises intrusive
 * interstitials on mobile), never over the cookie banner, and closed for good
 * with one tap.
 */
const SignupPrompt = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch { seen = true; }
    if (seen || SKIP.some((p) => pathname.startsWith(p))) return;
    const show = () => {
      if (document.documentElement.classList.contains("gcf-ask")) return; // cookie banner still showing
      setOpen(true);
      try { localStorage.setItem(KEY, String(Date.now())); } catch { /* storage blocked */ }
      trackEvent("signup_prompt_shown", { page: pathname });
      cleanup();
    };
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight > 0.6) show();
    };
    const timer = window.setTimeout(show, 45000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); }
    return cleanup;
  }, [pathname]);

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Fund alert emails" className="fixed inset-x-3 bottom-24 z-[55] mx-auto max-w-md sm:inset-x-auto sm:right-6 sm:bottom-24 sm:mx-0 sm:w-[420px]">
      <div className="relative rounded-2xl shadow-2xl">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 text-foreground-muted hover:text-primary">
          <X className="h-4 w-4" />
        </button>
        <FundAlerts source="slide_in" className="!p-4 !pr-12 sm:!p-6 sm:!pr-14" compact />
      </div>
    </div>
  );
};

export default SignupPrompt;
