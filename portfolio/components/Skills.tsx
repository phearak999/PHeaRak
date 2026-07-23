import { skills } from "@/data/content";
import SkillBars from "./SkillBars";

export default function Skills() {
  const [expLine1, expLine2] = skills.experienceLabel;

  return (
    <section className="skills" id="skills">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{skills.sectionTitle}</span>
        </div>

        <div className="skills-details">
          <div className="text">
            <div className="topic">{skills.topic}</div>
            <p data-aos="fade-right">{skills.body}</p>

            <div className="experience" data-aos="fade-right" data-aos-delay="100">
              <div className="num">{skills.experienceNumber}</div>
              <div className="exp">
                {expLine1} <br /> {expLine2}
              </div>
            </div>
          </div>

          <SkillBars />
        </div>

        <p className="skills-note" data-aos="fade-up">
          {skills.note}
        </p>
      </div>
    </section>
  );
}
