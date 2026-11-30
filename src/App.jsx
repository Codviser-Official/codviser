import { useEffect, useLayoutEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import BackgroundMesh from './components/BackgroundMesh';
import Navbar from './components/Navbar';
import PageHead from './PageHead';
import Hero from './components/Hero/index';

// Lazy loaded components
const Services = lazy(() => import('./components/Services/index'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs/index'));
const About = lazy(() => import('./components/About/index'));
const CTA = lazy(() => import('./components/CTA'));
const FAQ = lazy(() => import('./components/FAQ/index'));

const SectionLoader = () => <div style={{ height: '50svh' }} />;

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) return;

    // Scroll both the window and any potential wrappers
    window.scrollTo(0, 0);
    const wrappers = document.querySelectorAll('.scroll-wrapper, .page-wrapper');
    wrappers.forEach(w => w.scrollTo(0, 0));
  }, [pathname, hash]);
  return null;
}

const homeComponents = { Services, WhyChooseUs, About, CTA };

function HomeSections({ components }) {
  const { hash } = useLocation();
  const { Services: ServicesSection, WhyChooseUs: WhySection, About: AboutSection, CTA: ContactSection } = components;

  // This effect runs after the lazy sections commit, including on a direct hash URL.
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [hash]);

  return (
    <>
      <ServicesSection />
      <WhySection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

function Home({ components = homeComponents }) {
  return (
    <main className="scroll-wrapper">
      <Hero />

      <Suspense fallback={<SectionLoader />}>
        <HomeSections components={components} />
      </Suspense>
    </main>
  );
}

export function Site({ preloadedHome, faqPage }) {
  const FaqPage = faqPage ?? FAQ;
  return (
    <>
      <PageHead />
      <ScrollToTop />
      <BackgroundMesh />
      
      <Navbar />

      <Routes>
        <Route path="/" element={<Home components={preloadedHome} />} />
        <Route path="/faq" element={
          <main className="page-wrapper">
            <Suspense fallback={<SectionLoader />}>
              <FaqPage />
            </Suspense>
          </main>
        } />
      </Routes>
    </>
  )
}

export default function App() {
  return <Router><Site /></Router>;
}

