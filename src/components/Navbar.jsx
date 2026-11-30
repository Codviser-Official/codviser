import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import CodviserLogo from './CodviserLogo';
import { useIsMobile } from '../hooks/useIsMobile';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = useIsMobile()
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/';

  useEffect(() => {
    const wrapper = document.querySelector('.scroll-wrapper, .page-wrapper');
    const scroller = isMobile ? window : (wrapper || window);
    let previous;

    const onScroll = () => {
      const position = scroller === window ? window.scrollY : scroller.scrollTop;
      const next = position > 40;
      if (next === previous) return;
      previous = next;
      setScrolled(next);
    };

    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, [isMobile, location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const wrapper = document.querySelector('.scroll-wrapper');
    if (!wrapper) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { root: isMobile ? null : wrapper, threshold: 0.3 });
    const ids = ['hero', 'services', 'about', 'contact'];
    const observed = new Set();

    function observeSections() {
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section || observed.has(section)) continue;
        observed.add(section);
        observer.observe(section);
      }
      if (observed.size === ids.length) mutations.disconnect();
    }

    // Services, About and Contact can mount after the navbar's first effect.
    const mutations = new MutationObserver(observeSections);
    mutations.observe(wrapper, { childList: true });
    observeSections();

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [isMobile, location.pathname]);

  const close = () => setMenuOpen(false)

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    
    if (location.pathname !== '/') {
      navigate('/' + href);
      close();
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
      close();
    }
  };

  return (
    <>
      <nav className={`navbar${location.pathname === '/' ? ' navbar--home' : ''}${scrolled || menuOpen ? ' scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="nav-logo" aria-label="Codviser home" onClick={(e) => handleNavClick(e, '#hero')}>
          <CodviserLogo width={120} color="#000000" />
        </Link>

        {/* Links (Centered) */}
        <ul className="nav-links">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.replace('#', '')
            return (
              <li key={label}>
                <a
                  href={isHome ? href : `/${href}`}
                  className={location.pathname === '/' && active === id ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right side */}
        <div className="nav-right-actions">
          <button className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>
            Start Project
          </button>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            aria-label="Toggle menu"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(6.5px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-6.5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div id="mobile-navigation" className={`mobile-overlay${menuOpen ? ' open' : ''}`} inert={!menuOpen}>
        {NAV_LINKS.map(({ label, href }, i) => (
          <a
            key={label}
            href={isHome ? href : `/${href}`}
            onClick={(e) => handleNavClick(e, href)}
            className={`reveal-up stagger-${i + 1}${menuOpen ? ' reveal-visible' : ''}`}
          >
            {label}
          </a>
        ))}
      </div>
    </>
  )
}
