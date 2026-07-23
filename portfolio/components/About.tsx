import Image from "next/image";
import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaCircleCheck,
  FaDownload,
  FaGraduationCap,
  FaTrophy,
  FaUsers,
} from "react-icons/fa6";
import { about, site, type ChipIconId } from "@/data/content";

const chipIcons: Record<ChipIconId, IconType> = {
  graduation: FaGraduationCap,
  briefcase: FaBriefcase,
  trophy: FaTrophy,
  users: FaUsers,
};

export default function About() {
  return (
    <section className="about" id="about">
      <div className="content">
        <div className="title" data-aos="fade-up">
          <span>{about.sectionTitle}</span>
        </div>

        <div className="about-details">
          <div className="left" data-aos="fade-right">
            <Image
              src={site.photo}
              alt={about.photoAlt}
              width={640}
              height={640}
            />
          </div>

          <div className="right" data-aos="fade-left">
            <div className="topic">{about.topic}</div>
            <p>{about.body}</p>

            <div className="chips">
              {about.chips.map((chip) => {
                const Icon = chipIcons[chip.icon];

                return (
                  <span className="chip" key={chip.label}>
                    <Icon aria-hidden="true" />
                    {chip.label}
                  </span>
                );
              })}
            </div>

            <div className="strengths">
              <div className="strengths-title">{about.strengthsTitle}</div>
              <ul>
                {about.strengths.map((strength) => (
                  <li key={strength}>
                    <FaCircleCheck aria-hidden="true" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="button">
              <a className="btn-link" href={site.cv} download>
                {about.cta}
                <FaDownload aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
