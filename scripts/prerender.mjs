import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { getPageHead, publicPages } from '../src/seo.js';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', dist), 'utf8'));
const metadataSlot = /<title data-page-seo="">[^<]*<\/title>/;
const rootSlot = '<div id="root"></div>';

if (!metadataSlot.test(template) || !template.includes(rootSlot) || !template.includes('</head>')) {
  throw new Error('The built HTML is missing a pre-rendering slot');
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderHead(path) {
  return getPageHead(path).map(([name, attributes, content]) => {
    const entries = { 'data-page-seo': path, ...attributes };
    const attrs = Object.entries(entries).map(([key, value]) => ` ${key}="${escapeHtml(value)}"`).join('');
    if (content === undefined) return `<${name}${attrs}>`;
    return `<${name}${attrs}>${name === 'script' ? content : escapeHtml(content)}</${name}>`;
  }).join('\n    ');
}

function getRouteStyles(modules) {
  const visited = new Set();
  const styles = new Set();
  function visit(key) {
    if (visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Missing manifest entry for ${key}`);
    chunk.imports?.forEach(visit);
    chunk.css?.forEach((file) => styles.add(file));
  }
  modules.forEach(visit);
  return [...styles].filter((file) => !template.includes(`href="/${file}"`))
    .map((file) => `<link rel="stylesheet" href="/${file}">`).join('\n    ');
}

const server = await createServer({ server: { middlewareMode: true, watch: null, ws: false } });
try {
  const { renderPage } = await server.ssrLoadModule('/src/prerender.jsx');
  for (const [path, page] of Object.entries(publicPages)) {
    const body = renderPage(path);
    if (body.includes('<!--$!-->')) throw new Error(`Incomplete pre-render for ${path}`);
    const entrance = path === '/' ? ' data-entrance-pending' : '';
    const html = template
      .replace(metadataSlot, () => renderHead(path))
      .replace('</head>', () => `    ${getRouteStyles(page.modules)}\n</head>`)
      .replace(rootSlot, () => `<div id="root" data-prerendered${entrance}>${body}</div>`);
    await writeFile(new URL(page.output, dist), html);
    console.log(`Pre-rendered ${path} to dist/${page.output}`);
  }
} finally {
  await server.close();
}
