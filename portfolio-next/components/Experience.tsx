import { experience } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal as="h2" className="section__title">
          My <span>Experience</span>
        </Reveal>

        <div className="timeline">
          {experience.map((item) => (
            <Reveal as="article" className="timeline__item" key={item.role}>
              <div className="timeline__dot" aria-hidden />
              <div className="card timeline__card">
                <div className="timeline__header">
                  <h3 className="timeline__role">{item.role}</h3>
                  <span className="timeline__date">{item.date}</span>
                </div>
                <p className="timeline__org">{item.org}</p>
                <ul className="timeline__points" role="list">
                  {item.points.map((point, i) => (
                    <li key={i}>
                      <Icon name="angle-right" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
