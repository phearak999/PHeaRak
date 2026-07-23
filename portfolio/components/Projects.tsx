import type { IconType } from "react-icons";
import { FaAnchor, FaBuilding, FaCubes } from "react-icons/fa6";
import { projects, type ProjectIconId } from "@/data/content";

const projectIcons: Record<ProjectIconId, IconType> = {
  building: FaBuilding,
  cubes: FaCubes,
  anchor: FaAnchor,
};

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{projects.sectionTitle}</span>
        </div>

        <div className="boxes project-boxes">
          {projects.items.map((project, index) => {
            const Icon = projectIcons[project.icon];

            return (
              <div
                className="box"
                key={project.title}
                data-aos="fade-up"
                data-aos-delay={String(index * 100)}
              >
                <div className="icon">
                  <Icon aria-hidden="true" />
                </div>
                <div className="topic">{project.title}</div>
                {project.tag ? <div className="role-tag">{project.tag}</div> : null}
                <p>{project.description}</p>

                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
