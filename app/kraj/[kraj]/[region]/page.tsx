import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { AttractionCards } from '@/components/Cards';
import { citiesIn, getAttractions, getCountries, getCountry, getRegion } from '@/lib/data';
import { seo } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => getCountries().flatMap((k) => k.regions.map((r) => ({ kraj: k.slug, region: r.slug })));
type P = { params: Promise<{ kraj: string; region: string }> };

export async function generateMetadata({ params }: P) {
  const { kraj, region } = await params;
  const r = getRegion(kraj, region);
  if (!r) return {};
  return seo({ title: `Atrakcje ${r.loc}: bilety i wycieczki`, description: `Bilety do atrakcji i wycieczki ${r.loc}: porównanie cen oficjalnych i ofert pośredników.`, path: `/kraj/${kraj}/${region}/` });
}

export default async function RegionPage({ params }: P) {
  const { kraj, region } = await params;
  const k = getCountry(kraj);
  const r = getRegion(kraj, region);
  if (!k || !r) notFound();
  const cities = citiesIn(k.slug, r.slug);
  return (
    <>
      <section className="phead"><div className="wrap">
        <Crumbs items={[{ href: `/kraj/${k.slug}/`, label: k.name }, { href: `/kraj/${k.slug}/${r.slug}/`, label: r.name }]} />
        <span className="eyebrow">{k.name}</span>
        <h1>Atrakcje {r.loc}</h1>
      </div></section>
      {cities.map((c) => (
        <section className="wrap section-sm" key={c.slug}>
          <div className="sec-head"><h2>{c.name}</h2><a className="link-arrow" href={`/${c.slug}/`}>Wszystkie atrakcje →</a></div>
          <AttractionCards items={getAttractions(c.slug)} />
        </section>
      ))}
    </>
  );
}
