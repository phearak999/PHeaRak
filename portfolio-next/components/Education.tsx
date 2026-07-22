import { education } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';
import Certifications from './Certifications';

/* Education & Certifications section (#education) - two-column grid. */
export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <Reveal as="h2" className="section__title">
          Education &amp; <span>Certifications</span>
        </Reveal>

        <div className="grid grid--2">
          {/* Education column */}
          <Reveal>
            <h3 className="edu-subtitle">
              <Icon name="graduation-cap" /> Education
            </h3>

            {education.map((item) => (
              <article className="card edu-item" key={item.title}>
                <div className="edu-item__header">
                  <h4 className="edu-item__title">{item.title}</h4>
                  <span className="edu-item__date">{item.date}</span>
                </div>
                <p className="edu-item__org">{item.org}</p>
                {item.note && <p className="edu-item__note">{item.note}</p>}
              </article>
            ))}
          </Reveal>

          {/* Certifications column */}
          <Certifications />
        </div>
      </div>
    </section>
  );
}
