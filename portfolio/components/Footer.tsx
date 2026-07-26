import { footer, navLinks, site } from "@/data/content";
import SocialLinks from "./SocialLinks";
import ViewCounter from "./ViewCounter";

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo">
            {site.logo.first}
            <span>{site.logo.accent}</span>
          </div>
          <p>{footer.tagline}</p>
        </div>

        <div className="footer-nav">
          <div className="footer-heading">{footer.quickLinksTitle}</div>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-social">
          <div className="footer-heading">{footer.socialTitle}</div>
          <SocialLinks />
        </div>
      </div>

      <div className="text">
        <span>{footer.copyright}</span>
        <ViewCounter className="view-counter-footer" />
      </div>
    </footer>
  );
}
