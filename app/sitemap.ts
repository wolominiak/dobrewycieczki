import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/affiliate';
import { allAttractions, getCities, getCountries } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: SITE.url + p });
  return [
    u('/'), u('/kraj/'),
    ...getCountries().flatMap((k) => [u(`/kraj/${k.slug}/`), ...k.regions.map((r) => u(`/kraj/${k.slug}/${r.slug}/`))]),
    ...getCities().map((c) => u(`/${c.slug}/`)),
    ...allAttractions().map((a) => u(`/${a.city}/${a.slug}/`)),
  ];
}
