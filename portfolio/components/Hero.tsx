import { hero } from "@/data/content";
import HeroScenes from "./HeroScenes";
import RequestCvButton from "./RequestCvButton";
import SocialLinks from "./SocialLinks";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <section id="home">
      {/* Ambient decoration only. The glows are pure CSS at z-index -1; the two
          3D scenes render nothing at all below 1100px, under reduced motion or
          without WebGL. None of it affects layout. */}
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-blur-streak" aria-hidden="true" />
      <HeroScenes />

      <div className="main-container">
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
