import { projects } from '@/data/content';
import Reveal from './Reveal';
import Icon from './Icon';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal as="h2" className="section__title">
          My <span>Projects</span>
        </Reveal>

        <div className="grid grid--3">
          {projects.map((project) => (
            <Reveal
              as="article"
              className={`card project${project.placeholder ? ' project--placeholder' : ''}`}
              key={project.title}
            >
              <div className="project__top">
                <span className="project__icon"><Icon name={project.icon} /></span>
                {project.badge && (
                  <span className={`badge${project.badgeVariant === 'progress' ? ' badge--progress' : ''}`}>
                    {project.badge}
                  </span>
                )}
              </div>

              <h3 className="card__title">{project.title}</h3>
              <p className="project__desc">{project.description}</p>

              <ul className="tags tags--sm" role="list">
                {project.tags.map((tag) => (
                  <li className="tag" key={tag}>{tag}</li>
                ))}
              </ul>

              {project.href ? (
                <a className="project__link" href={project.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="angle-right" /> View project
                </a>
              ) : project.linkLabel ? (
                <span className="project__link project__link--muted">
                  <Icon name="lock" /> {project.linkLabel}
                </span>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
