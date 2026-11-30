import { useEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import { useIsMobile } from './hooks/useIsMobile';
import BackgroundMesh from './components/BackgroundMesh';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero/index';

// Lazy loaded components
const Services = lazy(() => import('./components/Services/index'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs/index'));
const About = lazy(() => import('./components/About/index'));
const CTA = lazy(() => import('./components/CTA'));
const FAQ = lazy(() => import('./components/FAQ/index'));

const SectionLoader = () => <div style={{ height: '50vh' }} />;

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) {
      const scrollToAnchor = () => {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView({ behavior: 'instant' });
      };

      // The destination may be inside a lazy-loaded section.
      const timer = setTimeout(scrollToAnchor, 100);
      return () => clearTimeout(timer);
    }

    // Scroll both the window and any potential wrappers
    window.scrollTo(0, 0);
    const wrappers = document.querySelectorAll('.scroll-wrapper, .page-wrapper');
    wrappers.forEach(w => w.scrollTo(0, 0));
  }, [pathname, hash]);
  return null;
}

function Home({ scrollWrapperRef }) {
  return (
    <div className="scroll-wrapper" ref={scrollWrapperRef}>
      <Hero />

      <Suspense fallback={<SectionLoader />}>
        <Services />
        <WhyChooseUs />
        <About />
        <CTA />
      </Suspense>
    </div>
  );
}

export default function App() {
  const isMobile = useIsMobile()
  const scrollWrapperRef = useRef(null)


  return (
    <Router>
      <ScrollToTop />
      <BackgroundMesh />
      
      <Navbar />

      <Routes>
        <Route path="/" element={<Home scrollWrapperRef={scrollWrapperRef} />} />
        <Route path="/faq" element={
          <div className="page-wrapper">
            <Suspense fallback={<SectionLoader />}>
              <FAQ />
            </Suspense>
          </div>
        } />
      </Routes>
    </Router>
  )
}

