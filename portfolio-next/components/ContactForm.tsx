'use client';

/* Contact form with client-side validation.
   Default: submits to Formspree (data/content.ts -> contact.formspreeAction).
   If the Formspree id is still the placeholder, it falls back to a pre-filled
   mailto. To switch to server-side email, point the action at /api/contact
   (see app/api/contact/route.ts) - the same FormData submit works. */
import { useState } from 'react';
import { contact, site } from '@/data/content';
import Icon from './Icon';

type Fields = 'name' | 'email' | 'message';
type Errors = Partial<Record<Fields, string>>;
type Status = { msg: string; type: 'success' | 'error' | '' };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [values, setValues] = useState<Record<Fields, string>>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ msg: '', type: '' });
  const [submitting, setSubmitting] = useState(false);

  const update = (field: Fields, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' })); // clear error as the user fixes it
  };

  const validate = (): boolean => {
    const next: Errors = {};
    const { name, email, message } = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    if (!name) next.name = 'Please enter your name.';
    if (!email) next.email = 'Please enter your email.';
    else if (!emailRe.test(email)) next.email = 'Please enter a valid email address.';
    if (!message) next.message = 'Please enter a message.';
    else if (message.length < 10) next.message = 'A little more detail, please (10+ characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ msg: '', type: '' });

    if (!validate()) {
      setStatus({ msg: 'Please fix the highlighted fields.', type: 'error' });
      return;
    }

    const action = contact.formspreeAction;

    // Fallback: if the Formspree id is not set yet, open a pre-filled email.
    if (action.includes('YOUR_FORM_ID')) {
      const body =
        `Name: ${values.name.trim()}%0D%0AEmail: ${values.email.trim()}` +
        `%0D%0A%0D%0A${encodeURIComponent(values.message.trim())}`;
      window.location.href =
        `mailto:${site.email}?subject=` +
        encodeURIComponent(`Portfolio contact from ${values.name.trim()}`) +
        `&body=${body}`;
      setStatus({
        msg: 'Opening your email app... (Tip: set your Formspree id to send from here directly.)',
        type: 'success',
      });
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      });
      if (res.ok) {
        setValues({ name: '', email: '', message: '' });
        setStatus({ msg: 'Thanks! Your message has been sent. I will get back to you soon.', type: 'success' });
      } else {
        const data = await res.json().catch(() => null);
        const msg =
          data && data.errors
            ? data.errors.map((x: { message: string }) => x.message).join(', ')
            : 'Something went wrong. Please try again.';
        setStatus({ msg, type: 'error' });
      }
    } catch {
      setStatus({ msg: `Network error. Please email ${site.email} instead.`, type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card contact__form" id="contact-form" action={contact.formspreeAction} method="POST" noValidate onSubmit={onSubmit}>
      <div className={`field${errors.name ? ' has-error' : ''}`}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          aria-invalid={Boolean(errors.name)}
          required
        />
        <small className="field__error">{errors.name}</small>
      </div>

      <div className={`field${errors.email ? ' has-error' : ''}`}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          aria-invalid={Boolean(errors.email)}
          required
        />
        <small className="field__error">{errors.email}</small>
      </div>

      <div className={`field${errors.message ? ' has-error' : ''}`}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="How can I help?"
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          required
        />
        <small className="field__error">{errors.message}</small>
      </div>

      <button type="submit" className="btn contact__submit" disabled={submitting}>
        <span className="btn__label">{submitting ? 'Sending...' : 'Send Message'}</span>
        <Icon name="paper-plane" />
      </button>

      <p className={`form-status${status.type ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">
        {status.msg}
      </p>
      <p className="form-fallback">
        Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </form>
  );
}
