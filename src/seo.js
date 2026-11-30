export const siteUrl = 'https://www.codviser.com';
const brand = 'Codviser';
const company = 'Codviser Software Agency';
const logo = siteUrl + '/favicon.png';

export const publicPages = {
  '/': {
    title: 'Codviser Software Agency | Web & App Development',
    description: 'Codviser is a software agency building websites, mobile apps, and custom software. We also help businesses with automation, digital marketing, and branding.',
    output: 'index.html',
    modules: [
      'src/components/Services/index.jsx',
      'src/components/WhyChooseUs/index.jsx',
      'src/components/About/index.jsx',
      'src/components/CTA.jsx',
    ],
  },
  '/faq': {
    title: 'Web & App Development FAQs | Codviser',
    description: 'Find answers to common questions about Codviser’s web and app development, custom software, automation, branding, and digital marketing services.',
    output: 'faq.html',
    modules: ['src/components/FAQ/index.jsx'],
  },
};

const organizationId = siteUrl + '/#organization';
const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: brand,
      alternateName: company,
      url: siteUrl + '/',
      logo,
      sameAs: ['https://www.facebook.com/Codviser', 'https://x.com/codviser'],
    },
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      name: brand,
      alternateName: company,
      url: siteUrl + '/',
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
  ],
};

export function getPageHead(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(publicPages, path) ? publicPages[path] : null;

  if (!page) {
    return [
      ['title', {}, 'Page not found | Codviser'],
      ['meta', { name: 'robots', content: 'noindex' }],
    ];
  }

  const url = siteUrl + path;
  const values = {
    'og:type': 'website',
    'og:site_name': brand,
    'og:url': url,
    'og:title': page.title,
    'og:description': page.description,
    'og:image': logo,
    'og:image:alt': 'Codviser logo',
    'og:image:width': '1440',
    'og:image:height': '1440',
  };
  const card = {
    'twitter:card': 'summary',
    'twitter:site': '@codviser',
    'twitter:title': page.title,
    'twitter:description': page.description,
    'twitter:image': logo,
    'twitter:image:alt': 'Codviser logo',
  };

  const tags = [
    ['title', {}, page.title],
    ['meta', { name: 'description', content: page.description }],
    ['link', { rel: 'canonical', href: url }],
    ...Object.entries(values).map(([property, content]) => ['meta', { property, content }]),
    ...Object.entries(card).map(([name, content]) => ['meta', { name, content }]),
  ];

  if (path === '/') {
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(siteGraph).replaceAll('<', '\\u003c')]);
  }

  return tags;
}
