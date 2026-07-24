"use client";

import { FaPaperPlane } from "react-icons/fa6";
import { focusContactForm } from "@/lib/scrollToContact";

/**
 * Replaces the old "Let's Chat" link, which opened Telegram. That profile is
 * private now, so the button puts the cursor in the message form instead - the
 * button already sits inside the contact section, next to the form.
 */
export default function LetsChatButton({ label }: { label: string }) {
  return (
    <button type="button" className="btn-link" onClick={focusContactForm}>
      {label}
      <FaPaperPlane aria-hidden="true" />
    </button>
  );
}
