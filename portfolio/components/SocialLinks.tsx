"use client";

import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaRedditAlien,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { socialLinks, socialNote, type SocialId } from "@/data/content";
import scrollToContact from "@/lib/scrollToContact";

const icons: Record<SocialId, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  telegram: FaTelegram,
  x: FaXTwitter,
  reddit: FaRedditAlien,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  github: FaGithub,
  tiktok: FaTiktok,
};

interface SocialLinksProps {
  /** Extra class appended to `.social-links`, e.g. "contact-social". */
  className?: string;
  "data-aos"?: string;
  "data-aos-delay"?: string;
}

/**
 * The circular outlined icon row, reused in the hero, contact and footer.
 *
 * These are buttons rather than links on purpose: the profile URLs are private,
 * so no href, title or URL string exists in the markup or the JS bundle. Each
 * button brings the visitor to the contact form instead. `<button>` gives us
 * Enter and Space activation and focusability for free.
 */
export default function SocialLinks({ className, ...aos }: SocialLinksProps) {
  return (
    // A fragment rather than a wrapper element, so the existing `.social-links`
    // spacing rules in every one of the three placements keep working untouched.
    <>
      <div className={className ? `social-links ${className}` : "social-links"} {...aos}>
        {socialLinks.map(({ id, label }) => {
          const Icon = icons[id];

          return (
            <button
              key={id}
              type="button"
              onClick={scrollToContact}
              aria-label={`${label} - contact me to connect`}
            >
              <Icon aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <p className="social-note">{socialNote}</p>
    </>
  );
}
