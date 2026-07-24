"use client";

import { useState, type FormEvent } from "react";
import { FaPaperPlane } from "react-icons/fa6";
import { contact } from "@/data/content";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

type StatusKind = "idle" | "success" | "error";

interface Status {
  kind: StatusKind;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IDLE: Status = { kind: "idle", message: "" };

function validate(values: {
  name: string;
  email: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>(IDLE);
  const [sending, setSending] = useState(false);

  const endpointConfigured = !contact.formspreeEndpoint.includes("YOUR_FORM_ID");

  const update = (field: keyof typeof values) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus(IDLE);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ kind: "error", message: "Please fix the fields above." });
      return;
    }

    // Until a Formspree endpoint is configured, hand the message to the
    // visitor's mail client with everything already filled in. Every social
    // icon and both CV buttons lead here, so this path must never dead-end.
    if (!endpointConfigured) {
      const subject = `Portfolio enquiry from ${values.name.trim()}`;
      const body = `${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`;

      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;

      setStatus({
        kind: "success",
        message: "Opening your email app with the message ready to send.",
      });
      return;
    }

    setSending(true);
    setStatus(IDLE);

    try {
      const response = await fetch(contact.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setValues({ name: "", email: "", message: "" });
      setStatus({
        kind: "success",
        message: "Thanks. Your message has been sent, I'll reply soon.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: `Something went wrong. Please email ${contact.email} instead.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      data-aos="fade-left"
      noValidate
    >
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your name"
          value={values.name}
          onChange={(event) => update("name")(event.target.value)}
          className={errors.name ? "invalid" : undefined}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          autoComplete="name"
        />
        <small className="error" id="name-error">
          {errors.name}
        </small>
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => update("email")(event.target.value)}
          className={errors.email ? "invalid" : undefined}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          autoComplete="email"
        />
        <small className="error" id="email-error">
          {errors.email}
        </small>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your project or role"
          value={values.message}
          onChange={(event) => update("message")(event.target.value)}
          className={errors.message ? "invalid" : undefined}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        <small className="error" id="message-error">
          {errors.message}
        </small>
      </div>

      <button type="submit" className="submit-btn" disabled={sending}>
        {sending ? "Sending..." : "Send Message"}
        <FaPaperPlane aria-hidden="true" />
      </button>

      <p
        className={status.kind === "idle" ? "form-status" : `form-status ${status.kind}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>

      <p className="form-fallback">
        Prefer email? Write to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
    </form>
  );
}
