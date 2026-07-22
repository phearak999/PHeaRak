import { NextResponse } from 'next/server';
import { Resend } from 'resend';

/* ==============================================================
   OPTIONAL server-side contact endpoint (Resend).
   --------------------------------------------------------------
   By default the contact form posts to Formspree (see
   data/content.ts -> contact.formspreeAction). This route lets you
   switch to your own server-side email instead.

   To enable:
   1. resend is already installed (npm i resend if you ever need it).
   2. Copy .env.local.example to .env.local and set:
        RESEND_API_KEY=...            (https://resend.com -> API Keys)
        CONTACT_FROM_EMAIL=...        (a Resend-verified sender, or
                                       onboarding@resend.dev for testing)
        CONTACT_TO_EMAIL=jessnophearak@gmail.com
   3. In data/content.ts set:
        formspreeAction: '/api/contact'
      The existing form submit (FormData POST) works against this route
      unchanged, and the JSON response shape matches what the form expects.
   ============================================================== */

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Email is not configured yet (missing RESEND_API_KEY).' },
        { status: 501 }
      );
    }

    // Accept both the form's FormData and JSON payloads.
    let name = '';
    let email = '';
    let message = '';
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const body = await request.json();
      name = String(body.name ?? '');
      email = String(body.email ?? '');
      message = String(body.message ?? '');
    } else {
      const form = await request.formData();
      name = String(form.get('name') ?? '');
      email = String(form.get('email') ?? '');
      message = String(form.get('message') ?? '');
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      return NextResponse.json({ error: 'Please fill in name, email and message.' }, { status: 400 });
    }

    const resend = new Resend(apiKey);
    const to = process.env.CONTACT_TO_EMAIL || 'jessnophearak@gmail.com';
    const from = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        { error: 'Could not send your message right now. Please try again later.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 });
  }
}
