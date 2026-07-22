import { about } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal as="h2" className="section__title">
          About <span>Me</span>
        </Reveal>

        <div className="about">
          <Reveal className="about__text">
            <p>{about.paragraph}</p>

            <ul className="chips" role="list">
              {about.chips.map((chip) => (
                <li className="chip" key={chip.label}>
                  <Icon name={chip.icon} /> {chip.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
