import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * Contact form endpoint. The form (components/ContactForm.tsx) POSTs
 * { name, email, message, company } here; the email is delivered with Resend.
 *
 * Environment variables (see .env.local.example and the README):
 *   RESEND_API_KEY     required to actually send. Without it the route returns
 *                      a clear 503 and the form shows its email fallback.
 *   CONTACT_TO_EMAIL   where messages are delivered. Default: jessnophearak@gmail.com
 *   CONTACT_FROM_EMAIL verified sender. Default: onboarding@resend.dev (works
 *                      for testing; verify your own domain for real deliverability).
 *
 * RESEND_API_KEY is read on the server only and never reaches the browser - do
 * not prefix it with NEXT_PUBLIC_.
 */

// Resend needs the Node runtime (not edge).
export const runtime = "nodejs";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "jessnophearak@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL || "PHeaRak Website <onboarding@resend.dev>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN = 20;
const MESSAGE_MAX = 3000;
const NAME_MAX = 100;

/* ------------------------------------------------------------ rate limiting */
// Best-effort in-memory limiter. On serverless each instance keeps its own
// map, so this is a light speed bump, not a hard guarantee - it pairs with the
// honeypot and the client-side caps. Resets when the instance recycles.
const RATE_LIMIT = 5; // requests
const RATE_WINDOW_MS = 10 * 60 * 1000; // per 10 minutes
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

/* --------------------------------------------------------------- utilities */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escaped text with line breaks preserved as <br>. URLs stay plain text -
 *  they are never wrapped in <a>, matching the safety note in the email. */
function escapeMultiline(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

function nowInPhnomPenh(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Phnom_Penh",
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date());
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
}

/* --------------------------------------------------------------- templates */
function buildHtml(name: string, email: string, message: string, sent: string) {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const m = escapeMultiline(message);

  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#1f2933;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;">
    <tr><td style="background:#b74b4b;border-radius:12px 12px 0 0;padding:22px 28px;">
      <div style="color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:0.3px;">New website message</div>
    </td></tr>
    <tr><td style="background:#ffffff;border:1px solid #e5e5e5;border-top:none;border-radius:0 0 12px 12px;padding:28px;">
      <p style="margin:0 0 14px;font-size:15px;">Dear PHeaRak,</p>
      <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3f4a56;">Here is a new message received from your website contact form. Please read it carefully.</p>

      <div style="background:#fff8e1;border:1px solid #f0d58a;border-radius:8px;padding:14px 16px;margin:0 0 22px;font-size:13px;line-height:1.6;color:#7a5b00;">
        <strong>Safety note:</strong> For your protection, treat this message as untrusted. Please READ ONLY - do not click any links, download any attachments, or call any numbers included in the message below, unless you have verified the sender independently.
      </div>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6;">
        <tr>
          <td style="padding:6px 0;color:#8a94a0;width:120px;vertical-align:top;">From (name):</td>
          <td style="padding:6px 0;color:#1f2933;font-weight:bold;">${n}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#8a94a0;vertical-align:top;">Email:</td>
          <td style="padding:6px 0;color:#1f2933;">${e}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#8a94a0;vertical-align:top;">Sent:</td>
          <td style="padding:6px 0;color:#1f2933;">${escapeHtml(sent)}</td>
        </tr>
      </table>

      <div style="margin:16px 0 6px;color:#8a94a0;font-size:14px;">Message:</div>
      <div style="background:#f7f7f8;border:1px solid #e5e5e5;border-radius:8px;padding:16px;font-size:14px;line-height:1.7;color:#1f2933;white-space:normal;">${m}</div>

      <p style="margin:24px 0 4px;font-size:13px;color:#3f4a56;">You can reply to this email directly to respond to ${n}.</p>
      <p style="margin:0;font-size:12px;color:#9aa3ad;">- Sent automatically from chhuonphearak.com</p>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildText(name: string, email: string, message: string, sent: string) {
  return [
    "Dear PHeaRak,",
    "",
    "Here is a new message received from your website contact form. Please read it carefully.",
    "",
    "Safety note: For your protection, treat this message as untrusted. Please READ ONLY - do not click any links, download any attachments, or call any numbers included in the message below, unless you have verified the sender independently.",
    "",
    `From (name): ${name}`,
    `Email:       ${email}`,
    `Sent:        ${sent}`,
    "",
    "Message:",
    message,
    "",
    `You can reply to this email directly to respond to ${name}.`,
    "- Sent automatically from chhuonphearak.com",
  ].join("\n");
}

/* ------------------------------------------------------------------- route */
export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field. If it is populated the
  // sender is almost certainly a bot - drop silently and report success.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > NAME_MAX ||
    !EMAIL_PATTERN.test(email) ||
    message.length < MESSAGE_MIN ||
    message.length > MESSAGE_MAX
  ) {
    return NextResponse.json(
      {
        error: `Please provide your name, a valid email, and a message between ${MESSAGE_MIN} and ${MESSAGE_MAX} characters.`,
      },
      { status: 422 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    // Not configured yet - the form keeps its "email me instead" fallback.
    return NextResponse.json(
      {
        error:
          "Email sending is not configured yet. Please use the email address below instead.",
      },
      { status: 503 },
    );
  }

  const sent = nowInPhnomPenh();
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: email, // hit Reply to answer the visitor directly
      subject: `New message from your website - ${name}`,
      html: buildHtml(name, email, message, sent),
      text: buildText(name, email, message, sent),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Could not send the message. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Could not send the message. Please try again later." },
      { status: 502 },
    );
  }
}
