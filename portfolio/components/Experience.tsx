import { FaRegCalendar } from "react-icons/fa6";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{experience.sectionTitle}</span>
        </div>

        <div className="timeline">
          {experience.items.map((item) => (
            <div className="timeline-item" key={item.role} data-aos="fade-up">
              <div className="timeline-dot" aria-hidden="true" />

              <div className="timeline-card">
                <div className="role">{item.role}</div>
                <div className="org">{item.org}</div>
                <div className="period">
                  <FaRegCalendar aria-hidden="true" />
                  {item.period}
                </div>

                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
