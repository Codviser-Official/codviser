# Codviser — Software Agency

Codviser is a software agency specialising in Website Development, App Development, Ads Marketing and Branding. We build experiences that move people.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Vanilla CSS (Apple-inspired design system)
- **Animations**: GSAP, CSS Animations
- **Contact**: EmailJS Integration

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Search setup after deployment

The production build writes complete HTML for `/` and `/faq` to `dist/index.html` and `dist/faq.html`. Vercel's clean URLs expose the FAQ at `/faq`. Publish `dist` using `npm run build` and retain the permanent redirects in `vercel.json`.

1. In Vercel's Domains settings, serve production from `www.codviser.com` and use a permanent 308 redirect for `codviser.com`. If a dashboard-level redirect still returns 307, update that setting. Confirm the redirects preserve paths and query strings. Check that `/faq` returns 200, `/faq/` redirects to `/faq`, and an unknown URL returns 404. [Vercel domain redirects](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
2. Add a Domain property for `codviser.com` in Google Search Console. Use the real DNS record provided by Google. Submit `https://www.codviser.com/sitemap.xml`, inspect the homepage and FAQ, and request indexing for each after deployment. Use Page indexing and the URL Inspection report to review crawl status and Google's selected canonical. [Google verification](https://support.google.com/webmasters/answer/9008080) and [Search Console setup](https://support.google.com/webmasters/answer/10267942)
3. In Bing Webmaster Tools, import the verified Google property or verify the website using the method Bing provides. Submit the same sitemap and inspect both URLs. [Bing verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
4. In Search Console, open Performance → Search results → Query → Custom (regex). Use `(?i)^(codviser|codeviser|codevicer|codvicer|codvisor|codevisor)( +.*)?$` to track the brand and spelling variants. Use `(?i)^codviser (software agency|software company|web development|digital solutions)$` to track the four longer queries separately. Compare 28-day periods for impressions, clicks, CTR, and position. Rare queries may be omitted from reports. Check Search Performance → Keywords in Bing for the same variants. [Google query filtering](https://support.google.com/webmasters/answer/17011165) and [Bing Search Performance](https://www.bing.com/webmasters/help/search-performance-c680da36)
5. After deployment, run PageSpeed Insights for both URLs. Use Search Console's Core Web Vitals report to monitor field LCP, INP, and CLS when enough data is available. [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

The structured data uses Codviser and Codviser Software Agency. Use spelling mistakes as monitoring terms only. Add a profile to `sameAs` after confirming it represents Codviser. Verification through DNS requires no code changes. For HTML file verification, place the real file supplied by the search engine in `public/` before building.
