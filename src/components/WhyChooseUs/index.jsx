import { WHY_DATA } from './why.config';
import { useInView } from '../../hooks/useInView';
import SocialIconsRow from '../SocialIconsRow';
import './why.css';

function followPointer(event) {
  if (event.pointerType !== 'mouse') return;

  const visual = event.currentTarget;
  const { left, top, width, height } = visual.getBoundingClientRect();
  const x = 2 * (event.clientX - left) / width - 1;
  const y = 2 * (event.clientY - top) / height - 1;

  visual.style.setProperty('--illustration-x', x);
  visual.style.setProperty('--illustration-y', y);
}

function resetPointer(event) {
  event.currentTarget.style.removeProperty('--illustration-x');
  event.currentTarget.style.removeProperty('--illustration-y');
}

function WhyFeature({ image, title, desc }) {
  const [ref, inView] = useInView(0.12);

  return (
    <article ref={ref} className={`why-feature reveal-up${inView ? ' reveal-visible' : ''}`}>
      <div className="why-feature-copy">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
      <div
        className="why-feature-visual"
        onPointerMove={followPointer}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
      >
        <div className="why-illustration">
          <img src={image} alt="" width="768" height="512" loading="lazy" decoding="async" />
        </div>
      </div>
    </article>
  );
}

export default function WhyChooseUs() {
  const [headerRef, headerInView] = useInView(0.12);

  return (
    <section className="section why-section" id="why-us" aria-labelledby="why-title">
      <div className="inner">
        <header ref={headerRef} className={`why-header reveal-up${headerInView ? ' reveal-visible' : ''}`}>
          <h2 className="section-title" id="why-title">{WHY_DATA.title}</h2>
          <p>{WHY_DATA.subtitle}</p>
        </header>

        <div className="why-features">
          {WHY_DATA.cards.map((feature) => (
            <WhyFeature key={feature.image} {...feature} />
          ))}
        </div>

        <div className="why-footer-icons">
          <SocialIconsRow />
        </div>
      </div>
    </section>
  );
}
