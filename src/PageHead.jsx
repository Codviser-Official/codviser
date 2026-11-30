import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageHead } from './seo';

export default function PageHead() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    if (document.head.querySelector('[data-page-seo]')?.getAttribute('data-page-seo') === path) return;

    const tags = document.createDocumentFragment();
    for (const [name, attributes, content] of getPageHead(path)) {
      const element = document.createElement(name);
      element.setAttribute('data-page-seo', path);
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
      if (content !== undefined) element.textContent = content;
      tags.append(element);
    }
    document.head.querySelectorAll('[data-page-seo]').forEach((element) => element.remove());
    document.head.append(tags);
  }, [pathname]);

  return null;
}
