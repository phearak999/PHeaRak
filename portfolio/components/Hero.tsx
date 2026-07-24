import Image from "next/image";
import { hero, site } from "@/data/content";
import RequestCvButton from "./RequestCvButton";
import SocialLinks from "./SocialLinks";
import Spline3D from "./Spline3D";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section id="home">
      {/* Ambient decoration. Both glows are pure CSS and sit at z-index -1;
          the 3D scene renders nothing at all on mobile or low-capability
          browsers. None of the three affect layout. */}
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-blur-streak" aria-hidden="true" />
      <Spline3D />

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
            <RequestCvButton label={hero.secondaryCta} className="ghost" />
          </div>
        </div>
      </div>
    </section>
  );
}
