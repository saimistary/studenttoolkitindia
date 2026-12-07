import { useEffect } from 'react';
import { safeJsonLdStringify } from '@/utils/security';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown>;
}

const BASE_ORIGIN = 'https://studenttoolkitindia.in';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('Student Toolkit India')
      ? title
      : `${title} | Student Toolkit India`;
    document.title = fullTitle;

    const canonicalUrl = `${BASE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('sti-jsonld');
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'sti-jsonld';
      script.type = 'application/ld+json';
      script.textContent = safeJsonLdStringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('sti-jsonld');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, path, structuredData]);

  return null;
}
