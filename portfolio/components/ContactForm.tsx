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
// Matches the server-side limits in app/api/contact/route.ts.
const MESSAGE_MIN = 20;
const MESSAGE_MAX = 3000;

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

  const messageLength = values.message.trim().length;
  if (messageLength < MESSAGE_MIN) {
    errors.message = `Please write at least ${MESSAGE_MIN} characters.`;
  } else if (messageLength > MESSAGE_MAX) {
    errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>(IDLE);
  const [sending, setSending] = useState(false);
  // Honeypot: bots fill this hidden field; humans never see it.
  const [company, setCompany] = useState("");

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

    setSending(true);
    setStatus(IDLE);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...values, company }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || `Request failed: ${response.status}`);
      }

      setValues({ name: "", email: "", message: "" });
      setStatus({
        kind: "success",
        message: "Thanks. Your message has been sent, I'll reply soon.",
      });
    } catch (err) {
      setStatus({
        kind: "error",
        message:
          err instanceof Error && err.message
            ? `${err.message} You can also email ${contact.email}.`
            : `Something went wrong. Please email ${contact.email} instead.`,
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

      {/* Honeypot - hidden from people, off the tab order, ignored by
          autofill. A filled value marks the sender as a bot server-side. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="company">Company</label>
        <input
          type="text"
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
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
