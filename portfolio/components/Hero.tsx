import Image from "next/image";
import { FaDownload } from "react-icons/fa6";
import { hero, site } from "@/data/content";
import SocialLinks from "./SocialLinks";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section id="home">
      <div className="main-container">
        <div className="home-img" data-aos="zoom-in">
          <Image
            src={site.photo}
            alt={hero.photoAlt}
            width={800}
            height={800}
            sizes="(max-width: 995px) 70vw, (max-width: 1312px) 32vw, 420px"
            preload
          />
        </div>

        <div className="content">
          <h1 data-aos="fade-left">
            {hero.greeting} <span>{hero.name}</span>
          </h1>

          <Typewriter />

          <p data-aos="fade-left" data-aos-delay="200">
            {hero.intro}
          </p>

          <SocialLinks data-aos="fade-left" data-aos-delay="300" />

          <div className="btn" data-aos="fade-left" data-aos-delay="400">
            <a className="btn-link" href="#contact">
              {hero.primaryCta}
            </a>
            <a className="btn-link ghost" href={site.cv} download>
              {hero.secondaryCta}
              <FaDownload aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
