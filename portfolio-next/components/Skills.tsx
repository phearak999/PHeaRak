import { skills } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal as="h2" className="section__title">
          My <span>Skills</span>
        </Reveal>

        <div className="grid grid--3">
          {skills.map((group) => (
            <Reveal as="article" className="card" key={group.title}>
              <div className="card__head">
                <span className="card__icon"><Icon name={group.icon} /></span>
                <h3 className="card__title">{group.title}</h3>
              </div>
              <ul className="tags" role="list">
                {group.skills.map((skill) => (
                  <li className="tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
