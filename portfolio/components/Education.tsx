import {
  FaAward,
  FaCertificate,
  FaEllipsis,
  FaGraduationCap,
  FaLanguage,
  FaRankingStar,
  FaRegCalendar,
} from "react-icons/fa6";
import { education } from "@/data/content";

export default function Education() {
  return (
    <section className="education" id="education">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{education.sectionTitle}</span>
        </div>

        <div className="edu-grid">
          <div className="edu-col" data-aos="fade-right">
            <div className="topic">
              <FaGraduationCap aria-hidden="true" />
              {education.educationTitle}
            </div>

            {education.items.map((item) => (
              <div className="edu-card" key={item.degree}>
                <div className="role">{item.degree}</div>
                <div className="org">{item.school}</div>
                <div className="period">
                  <FaRegCalendar aria-hidden="true" />
                  {item.period}
                </div>
                <p>{item.note}</p>
              </div>
            ))}
          </div>

          <div className="edu-col" data-aos="fade-left">
            <div className="topic">
              <FaCertificate aria-hidden="true" />
              {education.certificationsTitle}
            </div>

            <ul className="cert-list">
              {education.certifications.map((certification) => (
                <li key={certification}>
                  <FaAward aria-hidden="true" />
                  {certification}
                </li>
              ))}
              <li className="more">
                <FaEllipsis aria-hidden="true" />
                {education.certificationsMore}
              </li>
            </ul>
          </div>
        </div>

        <div className="edu-extras">
          <div className="extra-card" data-aos="fade-up">
            <div className="extra-title">
              <FaRankingStar aria-hidden="true" />
              {education.rankingTitle}
            </div>
            <div className="ranking">
              {education.ranking.map((entry) => (
                <div className="rank" key={entry.year}>
                  <span className="rank-year">{entry.year}</span>
                  <span className="rank-place">{entry.place}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="extra-card" data-aos="fade-up" data-aos-delay="100">
            <div className="extra-title">
              <FaLanguage aria-hidden="true" />
              {education.languagesTitle}
            </div>
            <div className="languages">
              {education.languages.map((language) => (
                <div className="language" key={language.name}>
                  <span className="lang-name">{language.name}</span>
                  <span className="lang-level">{language.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
