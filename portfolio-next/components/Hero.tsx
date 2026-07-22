/* Hero / #home. Server component that composes the client Typing widget,
   next/image photo, social row and CTA buttons. */
import Image from 'next/image';
import { hero, site } from '@/data/content';
import Reveal from './Reveal';
import Typing from './Typing';
import SocialLinks from './SocialLinks';
import Icon from './Icon';

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero__inner">
        <Reveal className="hero__photo">
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}, ${site.role}`}
            width={440}
            height={440}
            priority
          />
        </Reveal>

        <div className="hero__content">
          <Reveal as="h1" className="hero__title">
            Hi, It&apos;s <span>{hero.greetingName}</span>
          </Reveal>

          <Reveal as="h2" className="hero__subtitle">
            I&apos;m a <Typing roles={hero.roles} />
            <span className="sr-only">{hero.rolesSummary}</span>
          </Reveal>

          <Reveal as="p" className="hero__text">
            {hero.intro}
          </Reveal>

          <Reveal>
            <SocialLinks className="socials" />
          </Reveal>

          <Reveal className="hero__cta">
            <a href="#contact" className="btn">Hire Me</a>
            <a href={site.cvPath} className="btn btn--ghost" download>
              <Icon name="download" /> Download CV
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
