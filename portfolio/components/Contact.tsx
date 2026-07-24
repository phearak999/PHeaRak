import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { contact } from "@/data/content";
import ContactForm from "./ContactForm";
import LetsChatButton from "./LetsChatButton";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{contact.sectionTitle}</span>
        </div>

        <div className="text">
          <div className="topic">{contact.topic}</div>
          <p>{contact.body}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info" data-aos="fade-right">
            {/* Plain card, not a link: the Telegram profile is private. The
                number itself stays visible as a contact detail. */}
            <div className="info-card">
              <div className="icon">
                <FaPhone aria-hidden="true" />
              </div>
              <div className="info-text">
                <span className="label">{contact.phoneLabel}</span>
                <span className="value">{contact.phone}</span>
              </div>
            </div>

            <a className="info-card" href={`mailto:${contact.email}`}>
              <div className="icon">
                <FaEnvelope aria-hidden="true" />
              </div>
              <div className="info-text">
                <span className="label">Email</span>
                <span className="value">{contact.email}</span>
              </div>
            </a>

            <div className="info-card">
              <div className="icon">
                <FaLocationDot aria-hidden="true" />
              </div>
              <div className="info-text">
                <span className="label">Location</span>
                <span className="value">{contact.location}</span>
              </div>
            </div>

            <p className="cv-note">{contact.cvNote}</p>

            <div className="button">
              <LetsChatButton label={contact.cta} />
            </div>
          </div>

          <ContactForm />
        </div>

        <SocialLinks className="contact-social" data-aos="fade-up" />
      </div>
    </section>
  );
}
