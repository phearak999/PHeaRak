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
import { socialLinks, type SocialId } from "@/data/content";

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

/** The circular outlined icon row, reused in the hero, contact and footer. */
export default function SocialLinks({
  className,
  ...aos
}: SocialLinksProps) {
  return (
    <div className={className ? `social-links ${className}` : "social-links"} {...aos}>
      {socialLinks.map(({ id, label, href }) => {
        const Icon = icons[id];

        return (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noopener"
            aria-label={label}
            title={label}
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
