import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Body {
  email?: string;
  source?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, source }: Body = await req.json();
    const trimmed = (email ?? "").trim().toLowerCase();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) || trimmed.length > 320) {
      return new Response(JSON.stringify({ error: "Invalid email address" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const ip_address = req.headers.get("x-forwarded-for") || "unknown";
    const user_agent = req.headers.get("user-agent") || "unknown";

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { error: dbError } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: trimmed, source: source ?? null, ip_address, user_agent });

    if (dbError && !`${dbError.message}`.toLowerCase().includes("duplicate")) {
      console.error("DB error:", dbError);
      return new Response(JSON.stringify({ error: "Failed to subscribe" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Best-effort notification (non-fatal)
    try {
      const resendKey = Deno.env.get("RESEND_API_KEY");
      if (resendKey) {
        const resend = new Resend(resendKey);
        const html = `<p><strong>New subscriber:</strong> ${trimmed.replace(/[<>&"']/g, "")}</p><p>Source: ${String(source ?? "n/a").replace(/[<>&"']/g, "")}</p>`;
        const to = (Deno.env.get("ALERT_EMAILS") ?? "info@giftcityfunds.in,nexusadvisors.ind@gmail.com").split(",").map((x) => x.trim()).filter(Boolean);
        const ok = async (m: Record<string, unknown>) => { try { const r: any = await resend.emails.send(m as any); return !r?.error; } catch { return false; } };
        // Send from the site's address; if the domain isn't verified yet, fall back to Resend's test sender, one inbox at a time.
        if (!(await ok({ from: Deno.env.get("MAIL_FROM") ?? "GIFT City Funds <info@giftcityfunds.in>", to, subject: "New newsletter subscriber", html }))) {
          for (const t of to) await ok({ from: "GIFT City Funds <onboarding@resend.dev>", to: [t], subject: "New newsletter subscriber", html });
        }
      }
    } catch (e) {
      console.error("Email notify failed (non-fatal):", e);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("subscribe-newsletter error:", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});