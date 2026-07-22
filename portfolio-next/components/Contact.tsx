import { contact } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';
import SocialLinks from './SocialLinks';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal as="h2" className="section__title">
          Contact <span>Me</span>
        </Reveal>

        <div className="contact">
          {/* Direct info + socials */}
          <Reveal className="contact__info">
            {contact.info.map((item) => {
              const inner = (
                <>
                  <span className="contact__icon"><Icon name={item.icon} /></span>
                  <span>
                    <span className="contact__label">{item.label}</span>
                    <span className="contact__value">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a className="contact__item" href={item.href} key={item.label}>
                  {inner}
                </a>
              ) : (
                <div className="contact__item" key={item.label}>
                  {inner}
                </div>
              );
            })}

            <SocialLinks className="socials socials--sm" />
          </Reveal>

          {/* Form (fades in with the surrounding wrapper) */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
