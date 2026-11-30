import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Site } from './App';
import Services from './components/Services/index';
import WhyChooseUs from './components/WhyChooseUs/index';
import About from './components/About/index';
import CTA from './components/CTA';
import FAQ from './components/FAQ/index';

const preloadedHome = { Services, WhyChooseUs, About, CTA };

export function renderPage(pathname) {
  return renderToString(
    <StaticRouter location={pathname}>
      <Site preloadedHome={preloadedHome} faqPage={FAQ} />
    </StaticRouter>,
  );
}
