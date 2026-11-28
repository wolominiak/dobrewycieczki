import type { Metadata } from 'next';
import { SITE } from './affiliate';

const BRAND = ' | Dobre Wycieczki';
const TITLE_MAX = 62;
const DESC_MAX = 158;

export function clip(s: string, max: number) {
  const t = (s || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const i = cut.lastIndexOf(' ');
  return (i > max * 0.6 ? cut.slice(0, i) : cut).replace(/[,;:.\s-]+$/, '') + '…';
}

export function fullTitle(t: string) {
  const s = t.replace(/\s+/g, ' ').trim();
  return s.length + BRAND.length <= TITLE_MAX ? s + BRAND : s;
}

export function seo({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const t = fullTitle(title);
  const d = clip(description, DESC_MAX);
  return {
    title: { absolute: t },
    description: d,
    alternates: { canonical: path },
    openGraph: { title: t, description: d, url: path, siteName: SITE.name, locale: 'pl_PL', type: 'website' },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
