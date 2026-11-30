import { useLayoutEffect } from 'react';
import gsap from 'gsap';

function addCtaHoverMotion(cta) {
  const surface = cta.parentElement;
  const moveX = gsap.quickTo(cta, 'x', { duration: 0.65, ease: 'power3.out' });
  const moveY = gsap.quickTo(cta, 'y', { duration: 0.65, ease: 'power3.out' });

  function move(event) {
    if (event.pointerType !== 'mouse') return;

    const bounds = surface.getBoundingClientRect();
    const x = gsap.utils.clamp(-1, 1, 2 * (event.clientX - bounds.left) / bounds.width - 1);
    const y = gsap.utils.clamp(-1, 1, 2 * (event.clientY - bounds.top) / bounds.height - 1);

    moveX(x * 4);
    moveY(y * 4);
  }

  function reset() {
    moveX(0);
    moveY(0);
  }

  surface.addEventListener('pointermove', move, { passive: true });
  surface.addEventListener('pointerleave', reset);
  surface.addEventListener('pointercancel', reset);

  return () => {
    surface.removeEventListener('pointermove', move);
    surface.removeEventListener('pointerleave', reset);
    surface.removeEventListener('pointercancel', reset);
  };
}

export default function useHeroMotion(heroRef) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const nav = document.querySelector('.navbar--home');
    const root = document.getElementById('root');
    const entranceAlreadyVisible = root.hasAttribute('data-entrance-pending')
      && getComputedStyle(hero.querySelector('.hero-headline')).opacity === '1';
    const media = gsap.matchMedia(hero);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const observer = new IntersectionObserver(([entry]) => {
        hero.classList.toggle('hero-in-view', entry.isIntersecting);
      });
      observer.observe(hero);

      function stopObserving() {
        observer.disconnect();
        hero.classList.remove('hero-in-view');
      }

      if (entranceAlreadyVisible) return stopObserving;

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (nav) timeline.from(nav, { opacity: 0, y: -9, duration: 0.75 }, 0.1);

      timeline
        .from('.hero-line > span', { yPercent: 108, duration: 0.85, stagger: 0.1 }, 0.22)
        .from('.hero-subheadline', { opacity: 0, y: 12, duration: 0.68 }, 0.65)
        .from('.hero-cta-wrap', { opacity: 0, scale: 0.94, duration: 0.64 }, 0.83);

      if (getComputedStyle(hero.querySelector('.hero-stack')).display !== 'none') {
        timeline.from('.hero-stack', { opacity: 0, x: 16, duration: 0.72 }, 0.95);
      }

      const finishOnFocus = () => timeline.progress(1);
      hero.addEventListener('focusin', finishOnFocus);
      nav?.addEventListener('focusin', finishOnFocus);

      return () => {
        stopObserving();
        hero.removeEventListener('focusin', finishOnFocus);
        nav?.removeEventListener('focusin', finishOnFocus);
      };
    });
    root.removeAttribute('data-entrance-pending');

    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () =>
      addCtaHoverMotion(hero.querySelector('.hero-cta')));

    return () => media.revert();
  }, [heroRef]);
}
