import { useState } from 'react';
import { SERVICES } from './services.config';
import './services.css';

const ropeEnd = 4;
const ropeControl = 52;

export default function Services() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedService = SERVICES[selectedIndex];

  return (
    <section className="section provide-section" id="services" aria-labelledby="services-title">
      <div className="inner">
        <header className="services-intro">
          <div>
            <p className="services-eyebrow">Our Services</p>
            <h2 className="services-title" id="services-title">What We Provide</h2>
          </div>
          <p className="provide-subtitle">End-to-end digital solutions tailored for your business.</p>
        </header>

        <div className="services-gallery-scroll" role="region" aria-label="Service cards" tabIndex={0}>
          <div className="services-rope-track" style={{ '--service-count': SERVICES.length }}>
            <svg className="services-rope" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0 ${ropeEnd} Q50 ${ropeControl} 100 ${ropeEnd}`} vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="services-gallery" role="list">
              {SERVICES.map(({ image, title, description }, index) => {
                // The center of each grid column lands at the same fraction along the rope.
                const position = (index + 0.5) / SERVICES.length;
                const attachment = ropeEnd + 2 * (ropeControl - ropeEnd) * position * (1 - position);

                return (
                  <li className="service-hanging-slot" key={image} style={{ '--rope-attachment': `${attachment}px` }}>
                    <div className="service-hanger">
                      <article className="service-hanging-card">
                        <img src={image} alt="" loading="lazy" decoding="async" width="640" height="480" />
                        <button
                          className="service-card-select"
                          type="button"
                          aria-label={title}
                          aria-pressed={index === selectedIndex}
                          aria-controls="services-mobile-detail"
                          onClick={() => setSelectedIndex(index)}
                        />
                        <div className="service-hanging-copy">
                          <h3>{title}</h3>
                          <p>{description}</p>
                        </div>
                      </article>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="services-mobile-detail" id="services-mobile-detail" aria-live="polite">
          <img src={selectedService.image} alt="" loading="lazy" decoding="async" width="640" height="480" />
          <div className="service-hanging-copy">
            <h3>{selectedService.title}</h3>
            <p>{selectedService.description}</p>
          </div>
        </div>

        <div className="services-project">
          <p>Ready to build something great?</p>
          <a href="#contact">Start a project</a>
        </div>
      </div>
    </section>
  );
}
