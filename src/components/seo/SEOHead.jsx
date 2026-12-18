import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMetadata, metaTags } from '../../seo/pages';

export function SEOHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageMetadata(pathname);
    document.title = page.fullTitle;
    for (const [attribute, key, value] of metaTags(page)) {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.append(element);
      }
      element.content = value;
    }
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = page.canonical;
    document.head.querySelectorAll('script[data-gamehub-ld]').forEach((element) => element.remove());
    for (const schema of page.structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.gamehubLd = '';
      script.textContent = JSON.stringify(schema);
      document.head.append(script);
    }
  }, [pathname]);

  return null;
}
