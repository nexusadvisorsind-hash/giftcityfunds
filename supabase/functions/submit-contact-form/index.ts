import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "npm:resend@2.0.0";
import { journeyPdf, toBase64, plain, DISCLAIMER, SIGNATURE } from "./journey-pdf.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  location?: string;
  country?: string;
  investorType?: string;
  message?: string;
  consentResponse?: boolean;
  consentUpdates?: boolean;
  consentNoticeVersion?: string;
  source?: string;
  journey?: [string, string][];
}

// Who gets the lead alerts. Override with the ALERT_EMAILS secret (comma-separated).
const ALERT_TO = (Deno.env.get("ALERT_EMAILS") ?? "info@giftcityfunds.in,nexusadvisors.ind@gmail.com")
  .split(",").map((x) => x.trim()).filter(Boolean);
// Sends from the site's own address; needs giftcityfunds.in verified in Resend.
const FROM = Deno.env.get("MAIL_FROM") ?? "Anup Vatyani | GIFT City Funds <info@giftcityfunds.in>";
const FALLBACK_FROM = "GIFT City Funds <onboarding@resend.dev>";
const REPLY_TO = "info@giftcityfunds.in";
const ANUP_WA = "919537533533";

// Resend 2.x returns { data, error } instead of throwing; treat both as failure.
async function send(msg: Record<string, unknown>) {
  try {
    const r: any = await resend.emails.send(msg as any);
    if (r?.error) { console.error("Resend error:", r.error?.message ?? r.error); return false; }
    return true;
  } catch (e) { console.error("Resend threw:", e); return false; }
}

// Escape user input before putting it into the notification email.
const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: ContactFormData = await req.json();
    // Do not log the submission itself: it contains personal data.
    console.log("Received contact form submission");

    // Basic spam protection: validate required fields
    if (!formData.name || !formData.email) {
      return new Response(
        JSON.stringify({ error: "Name and email are required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // The form cannot be sent without consent; reject direct calls that skip it.
    if (formData.consentResponse !== true) {
      return new Response(
        JSON.stringify({ error: "Consent is required to process this enquiry" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Get client IP and user agent for spam tracking
    const ip_address = req.headers.get("x-forwarded-for") || "unknown";
    const user_agent = req.headers.get("user-agent") || "unknown";

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Store in database
    const { data: submission, error: dbError } = await supabase
      .from("contact_submissions")
      .insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        whatsapp: formData.whatsapp || null,
        location: formData.location || null,
        country: formData.country || null,
        investor_type: formData.investorType || null,
        message: formData.message || null,
        ip_address,
        user_agent,
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error(`Failed to save submission: ${dbError.message}`);
    }

    console.log("Saved to database:", submission.id);

    // Separate, optional consent to updates: add to the newsletter list.
    if (formData.consentUpdates === true) {
      const { error: subError } = await supabase
        .from("newsletter_subscribers")
        .insert({ email: String(formData.email).trim().toLowerCase(), source: "contact_form_optin", ip_address, user_agent });
      if (subError && !`${subError.message}`.toLowerCase().includes("duplicate")) {
        console.error("Newsletter opt-in error (non-fatal):", subError.message);
      }
    }

    // Emails: alert to Anup (with the journey PDF), and a copy to the visitor.
    const mail = { alert: false, client: false, pdf: false };
    try {
      const isJourney = formData.source === "practice_run" && Array.isArray(formData.journey);
      const rows: [string, string][] = isJourney
        ? formData.journey!.slice(0, 12).map((r) => [String(r?.[0] ?? "").slice(0, 80), String(r?.[1] ?? "").slice(0, 600)] as [string, string]).filter(([h, d]) => h && d)
        : [];
      const first = String(formData.name).trim().split(/\s+/)[0].slice(0, 40);
      const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

      let attachments: { filename: string; content: string }[] | undefined;
      if (rows.length) {
        try {
          const pdf = await journeyPdf({ name: plain(formData.name).slice(0, 80), country: plain(formData.country ?? "-"), rows, date });
          attachments = [{ filename: "GIFT-City-sample-journey.pdf", content: toBase64(pdf) }];
          mail.pdf = true;
        } catch (e) { console.error("PDF error (non-fatal):", e); }
      }

      const digits = String(formData.whatsapp || formData.phone || "").replace(/\D/g, "");
      const waText = `Hi ${first}, this is Anup Vatyani from GIFT City Funds. Thank you for trying the GIFT City practice run. I'm sending your sample journey (education only) as a PDF here. Please ask me anything about it.`;
      const waLink = digits.length >= 9 ? `https://wa.me/${digits}?text=${encodeURIComponent(isJourney ? waText : `Hi ${first}, this is Anup Vatyani from GIFT City Funds. Thank you for your message on giftcityfunds.in.`)}` : "";
      const btn = (href: string, label: string, bg: string) =>
        `<a href="${esc(href)}" style="display:inline-block;margin:4px 8px 4px 0;padding:10px 16px;border-radius:8px;background:${bg};color:#fff;text-decoration:none;font-weight:600">${label}</a>`;
      const rowsHtml = rows.map(([h, d]) => `<tr><td style="padding:8px 12px 8px 0;vertical-align:top;font-weight:600;color:#0b1a37;white-space:nowrap">${esc(h)}</td><td style="padding:8px 0;color:#334155">${esc(d)}</td></tr>`).join("");

      const alertHtml = `
        <h2 style="margin:0 0 8px">${isJourney ? "New practice-run lead" : "New contact form enquiry"}</h2>
        <p><strong>Name:</strong> ${esc(formData.name)}<br/>
        <strong>Email:</strong> ${esc(formData.email)}<br/>
        ${formData.phone ? `<strong>Phone:</strong> ${esc(formData.phone)}<br/>` : ""}
        ${formData.country ? `<strong>Country:</strong> ${esc(formData.country)}<br/>` : ""}
        ${formData.investorType ? `<strong>Investor type:</strong> ${esc(formData.investorType)}<br/>` : ""}
        ${isJourney ? `<strong>Prefers:</strong> ${formData.whatsapp ? "WhatsApp" : "Email"}` : ""}</p>
        <p>${waLink ? btn(waLink, "WhatsApp this client", "#15803d") : ""}${btn(`mailto:${formData.email}`, "Email this client", "#1d4ed8")}</p>
        ${isJourney ? `<p style="color:#475569">The journey PDF is attached. The client has also been emailed a copy (if sending from info@ works). To send it on WhatsApp: tap the green button, then attach the PDF.</p><table style="border-collapse:collapse;font-size:14px">${rowsHtml}</table>`
          : formData.message ? `<p><strong>Message:</strong><br/>${esc(formData.message).replace(/\n/g, "<br/>")}</p>` : ""}
        <hr/>
        <p><small>Consent to reply (phone, WhatsApp, email): yes (privacy notice ${esc(formData.consentNoticeVersion ?? "unversioned")})</small><br/>
        <small>Consent to email updates: ${formData.consentUpdates === true ? "yes" : "no"}</small><br/>
        <small>Submitted at: ${new Date().toISOString()} | Ref ${esc(submission.id)}</small></p>`;
      const alertMsg = {
        to: ALERT_TO,
        reply_to: formData.email,
        subject: isJourney ? `Practice-run lead: ${plain(formData.name).slice(0, 60)} (${plain(formData.country ?? "")})` : `New enquiry: ${plain(formData.name).slice(0, 60)}`,
        html: alertHtml,
        attachments,
      };
      mail.alert = await send({ from: FROM, ...alertMsg });
      if (!mail.alert) {
        // Resend's test sender only reaches the account owner's inbox, so try each address on its own.
        for (const to of ALERT_TO) mail.alert = (await send({ from: FALLBACK_FROM, ...alertMsg, to: [to] })) || mail.alert;
      }

      // Copy to the visitor. Only works once giftcityfunds.in is verified in Resend.
      const clientHtml = `
        <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#0b1a37;max-width:600px">
        <p>Hi ${esc(first)},</p>
        ${isJourney
          ? `<p>Thank you for trying the GIFT City practice run. Your sample journey is attached as a PDF, and here it is in short:</p>
             <p style="background:#fff8e6;border:1px solid #f0d9a6;border-radius:8px;padding:10px 12px;color:#6b4a0c"><b>Sample journey, for education only.</b> The funds, numbers and details are examples. This is not a real investment, an offer or advice.</p>
             <table style="border-collapse:collapse;font-size:14px">${rowsHtml}</table>`
          : `<p>Thank you for writing to GIFT City Funds. We have your message and Anup will reply within one working day.</p>`}
        <p>Questions? Just reply to this email, or message Anup on WhatsApp.</p>
        <p>${btn(`https://wa.me/${ANUP_WA}?text=${encodeURIComponent(`Hi Anup, I'm ${first}. I ${isJourney ? "did the GIFT City practice run" : "sent a message on giftcityfunds.in"} and have a question.`)}`, "Message Anup on WhatsApp", "#15803d")}</p>
        <p>Regards,<br/>Anup Vatyani<br/>GIFT City Funds</p>
        <p style="font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:10px">${esc(DISCLAIMER)}<br/><br/>${esc(SIGNATURE)}<br/>You are receiving this because you asked for it on giftcityfunds.in. To stop all contact, reply "STOP".</p>
        </div>`;
      mail.client = await send({
        from: FROM,
        to: [formData.email],
        reply_to: REPLY_TO,
        subject: isJourney ? "Your sample GIFT City journey (education only)" : "We have your message - GIFT City Funds",
        html: clientHtml,
        attachments,
      });
      console.log("Mail result:", JSON.stringify(mail));
    } catch (emailError) {
      console.error("Email error (non-fatal):", emailError);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Form submitted successfully",
        id: submission.id,
        mail,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in submit-contact-form function:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
