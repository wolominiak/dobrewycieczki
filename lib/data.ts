import fs from 'fs';
import path from 'path';
import geo from '@/data/geo.json';
import type { Attraction, City, Country } from './types';

// Dane: data/geo.json (kraje i regiony), content/cities/*.json, content/attractions/<miasto>/*.json.
// Nowe miasto = nowy plik w content/cities + katalog z atrakcjami. Kraj i region dopisać w geo.json.

const ROOT = process.cwd();
const readJson = <T,>(p: string): T => JSON.parse(fs.readFileSync(p, 'utf8'));

export const getCountries = (): Country[] => geo.countries;
export const getCountry = (slug: string) => getCountries().find((c) => c.slug === slug);
export const getRegion = (country: string, region: string) => getCountry(country)?.regions.find((r) => r.slug === region);

let cityCache: City[] | null = null;
export function getCities(): City[] {
  if (cityCache) return cityCache;
  const dir = path.join(ROOT, 'content/cities');
  cityCache = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => readJson<City>(path.join(dir, f)));
  return cityCache;
}
export const getCity = (slug: string) => getCities().find((c) => c.slug === slug);
export const citiesIn = (country: string, region?: string) =>
  getCities().filter((c) => c.country === country && (!region || c.region === region));

const attrCache = new Map<string, Attraction[]>();
export function getAttractions(city: string): Attraction[] {
  if (attrCache.has(city)) return attrCache.get(city)!;
  const dir = path.join(ROOT, 'content/attractions', city);
  const list = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => readJson<Attraction>(path.join(dir, f)))
    : [];
  list.sort((a, b) => (ORDER[a.slug] ?? 99) - (ORDER[b.slug] ?? 99) || a.name.localeCompare(b.name, 'pl'));
  attrCache.set(city, list);
  return list;
}
export const getAttraction = (city: string, slug: string) => getAttractions(city).find((a) => a.slug === slug);
export const allAttractions = () => getCities().flatMap((c) => getAttractions(c.slug));

// Kolejność na liście miasta: najpopularniejsze najpierw
const ORDER: Record<string, number> = {
  koloseum: 1, 'muzea-watykanskie': 2, 'bazylika-sw-piotra': 3, panteon: 4, 'fontanna-di-trevi': 5,
  'galeria-borghese': 6, 'zamek-sw-aniola': 7, 'pompeje-z-rzymu': 8,
};

export const CATEGORY: Record<Attraction['category'], string> = {
  zabytki: 'Zabytki', muzea: 'Muzea', wycieczki: 'Wycieczki', widoki: 'Widoki',
};

/** Indeks do wyszukiwarki (kraj, region, miasto, atrakcja) */
export function searchIndex() {
  return allAttractions().map((a) => {
    const c = getCity(a.city)!;
    const k = getCountry(c.country)!;
    const r = getRegion(c.country, c.region)!;
    return {
      href: `/${c.slug}/${a.slug}/`, name: a.name, alt: a.alt || '', city: c.name, citySlug: c.slug,
      country: k.name, countrySlug: k.slug, region: r.name, regionSlug: r.slug,
      category: CATEGORY[a.category], price: a.official?.price ?? null,
    };
  });
}
export type SearchItem = ReturnType<typeof searchIndex>[number];
