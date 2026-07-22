import { certifications, certificationsMore } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';

/* Certifications column - rendered inside the Education section's grid. */
export default function Certifications() {
  return (
    <Reveal>
      <h3 className="edu-subtitle">
        <Icon name="certificate" /> Certifications
      </h3>

      <ul className="cert-list" role="list">
        {certifications.map((cert) => (
          <li className="card cert" key={cert.title}>
            <span className="cert__icon"><Icon name="check" /></span>
            <div>
              <p className="cert__title">{cert.title}</p>
              {cert.meta && <span className="cert__meta">{cert.meta}</span>}
            </div>
          </li>
        ))}
      </ul>

      <p className="cert-more">{certificationsMore}</p>
    </Reveal>
  );
}
