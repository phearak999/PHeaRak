import { footer, footerSocialKeys, nav, site } from '@/data/content';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const quickLinks = nav.filter((item) => item.id !== 'home');

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">{site.logo}</a>
          <p className="footer__role">{footer.roleLine}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {quickLinks.map((item) => (
            <a href={`#${item.id}`} key={item.id}>{item.label}</a>
          ))}
        </nav>

        <SocialLinks className="socials socials--sm footer__socials" only={footerSocialKeys} />
      </div>

      <div className="footer__bottom">
        <p>{footer.copyright}</p>
      </div>
    </footer>
  );
}
