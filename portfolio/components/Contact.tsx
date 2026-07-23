import { FaEnvelope, FaLocationDot, FaPhone, FaTelegram } from "react-icons/fa6";
import { contact } from "@/data/content";
import ContactForm from "./ContactForm";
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
            <a
              className="info-card"
              href={contact.telegram}
              target="_blank"
              rel="noopener"
            >
              <div className="icon">
                <FaPhone aria-hidden="true" />
              </div>
              <div className="info-text">
                <span className="label">{contact.phoneLabel}</span>
                <span className="value">{contact.phone}</span>
              </div>
            </a>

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

            <div className="button">
              <a
                className="btn-link"
                href={contact.telegram}
                target="_blank"
                rel="noopener"
              >
                {contact.cta}
                <FaTelegram aria-hidden="true" />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>

        <SocialLinks className="contact-social" data-aos="fade-up" />
      </div>
    </section>
  );
}
