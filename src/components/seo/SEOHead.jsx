import { useEffect } from 'react';

const SITE_NAME = 'GAMEHUB';
const BASE_URL = typeof window !== 'undefined' ? window.location.origin : 'https://gamehub.example.com';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Manages document title, meta description, canonical URL, Open Graph,
 * Twitter/X cards, and Schema.org JSON-LD structured data per route.
 */
export function SEOHead({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  keywords,
  structuredData = [],
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} // Next-Gen Gaming Platform`;
    const canonicalUrl = `${BASE_URL}${path}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    if (image) upsertMeta('property', 'og:image', image);

    // Twitter / X
    upsertMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    if (image) upsertMeta('name', 'twitter:image', image);

    // JSON-LD Structured Data
    const existingScripts = document.head.querySelectorAll('script[data-gamehub-ld="true"]');
    existingScripts.forEach((s) => s.remove());

    structuredData.forEach((schema) => {
      if (!schema) return;
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-gamehub-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [title, description, path, image, type, keywords, structuredData]);

  return null;
}
