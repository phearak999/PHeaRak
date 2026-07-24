"use client";

import { FaPaperPlane } from "react-icons/fa6";
import scrollToContact from "@/lib/scrollToContact";

interface RequestCvButtonProps {
  label: string;
  /** Extra class appended to `.btn-link`, e.g. "ghost" in the hero. */
  className?: string;
}

/**
 * Replaces the old "Download CV" links. The PDF is no longer published, so this
 * exposes no file path - it just brings the visitor to the contact form.
 */
export default function RequestCvButton({
  label,
  className,
}: RequestCvButtonProps) {
  return (
    <button
      type="button"
      className={className ? `btn-link ${className}` : "btn-link"}
      onClick={scrollToContact}
    >
      {label}
      <FaPaperPlane aria-hidden="true" />
    </button>
  );
}
