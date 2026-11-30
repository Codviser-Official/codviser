export default function HeroStack() {
  return (
    <ul className="hero-stack" aria-label="Technology stack">
      <li title="React">
        <svg viewBox="0 0 24 24" role="img" aria-label="React" fill="none" stroke="currentColor" strokeWidth="1.25">
          <ellipse cx="12" cy="12" rx="10" ry="4.25" />
          <ellipse cx="12" cy="12" rx="10" ry="4.25" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.25" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.45" fill="currentColor" stroke="none" />
        </svg>
      </li>
      <li title="Vite">
        <svg viewBox="0 0 24 24" role="img" aria-label="Vite" fill="none" stroke="currentColor" strokeLinejoin="round">
          <path d="m9 5-7-1 10 18L22 4l-6 1" strokeWidth="1.5" />
          <path d="m10.5 2 6-1-3 7 3.5-.5-6 10 1-6-3 .5z" fill="currentColor" stroke="none" />
        </svg>
      </li>
      <li title="Tailwind CSS">
        <svg viewBox="0 0 24 24" role="img" aria-label="Tailwind CSS" fill="currentColor">
          <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.23 1.55.88 2.26 1.61C13.62 10.6 14.95 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.23-1.55-.88-2.26-1.61C16.38 6.2 15.05 4.8 12 4.8ZM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.23 1.55.88 2.26 1.61C7.62 17.8 8.95 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.23-1.55-.88-2.26-1.61C10.38 13.4 9.05 12 6 12Z" />
        </svg>
      </li>
      <li className="hero-stack-count" aria-label="GSAP and EmailJS" title="GSAP and EmailJS">
        <span aria-hidden="true">+2</span>
      </li>
    </ul>
  );
}
