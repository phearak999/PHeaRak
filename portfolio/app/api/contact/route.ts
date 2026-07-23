import { NextResponse } from "next/server";

/**
 * Optional server-side contact endpoint.
 *
 * The contact form posts to Formspree by default (see `data/content.ts`).
 * If you would rather send mail from your own server, switch to this route:
 *
 *   1. npm install resend
 *   2. Put RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local
 *      (copy .env.local.example).
 *   3. Uncomment the two blocks marked "RESEND" below.
 *   4. In components/ContactForm.tsx, post to "/api/contact" instead of
 *      `contact.formspreeEndpoint`.
 *
 * Note: this runs on the server, so RESEND_API_KEY never reaches the browser.
 * Do not prefix it with NEXT_PUBLIC_.
 */

// --- RESEND (1 of 2): uncomment after `npm install resend` ------------------
// import { Resend } from "resend";
// const resend = new Resend(process.env.RESEND_API_KEY);
// ---------------------------------------------------------------------------

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please provide a name, a valid email and a longer message." },
      { status: 422 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      {
        error:
          "Email sending is not configured. Set RESEND_API_KEY in .env.local and enable the RESEND blocks in app/api/contact/route.ts.",
      },
      { status: 501 },
    );
  }

  // --- RESEND (2 of 2): uncomment to actually send the mail -----------------
  // try {
  //   await resend.emails.send({
  //     // Must be a domain you have verified in Resend. "onboarding@resend.dev"
  //     // works for testing.
  //     from: "Portfolio <onboarding@resend.dev>",
  //     to: [process.env.CONTACT_TO_EMAIL ?? "jessnophearak@gmail.com"],
  //     replyTo: email,
  //     subject: `Portfolio message from ${name}`,
  //     text: `From: ${name} <${email}>\n\n${message}`,
  //   });
  //
  //   return NextResponse.json({ ok: true });
  // } catch {
  //   return NextResponse.json(
  //     { error: "Could not send the message. Please try again later." },
  //     { status: 502 },
  //   );
  // }
  // -------------------------------------------------------------------------

  return NextResponse.json(
    {
      error:
        "The RESEND blocks in app/api/contact/route.ts are still commented out.",
    },
    { status: 501 },
  );
}
