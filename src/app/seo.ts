import { DOCUMENT, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { site } from './site';

/** Sets the search and link-preview tags. Pages are pre-rendered, so these end up in the static HTML. */
export function describePage(title: string, description: string, path: string): void {
  const meta = inject(Meta);
  const doc = inject(DOCUMENT);
  const url = site.url + path;

  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ property: 'og:title', content: title });
  meta.updateTag({ property: 'og:description', content: description });
  meta.updateTag({ property: 'og:type', content: 'website' });
  meta.updateTag({ property: 'og:url', content: url });
  meta.updateTag({ property: 'og:image', content: `${site.url}/images/dashboard.jpg` });

  let canonical = doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = doc.createElement('link');
    canonical.rel = 'canonical';
    doc.head.appendChild(canonical);
  }
  canonical.href = url;
}
