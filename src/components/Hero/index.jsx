import { useRef } from 'react';
import HeroStack from './HeroStack';
import useHeroMotion from './useHeroMotion';
import './hero.css';

export default function Hero() {
  const heroRef = useRef(null);
  useHeroMotion(heroRef);

  return (
    <section ref={heroRef} id="hero" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-content">
          <h1 className="hero-headline" id="hero-title">
            <span className="hero-line"><span>We build software</span></span>{' '}
            <span className="hero-line"><span>that thinks with</span></span>{' '}
            <span className="hero-line"><span>your business.</span></span>
          </h1>
          <p className="hero-subheadline">
            Codviser helps startups and businesses grow online with web and app development,
            strategic marketing, and branding.
          </p>
          <div className="hero-cta-wrap">
            <a href="#contact" className="hero-cta">Start a project</a>
          </div>
        </div>

        <HeroStack />
      </div>
    </section>
  );
}
