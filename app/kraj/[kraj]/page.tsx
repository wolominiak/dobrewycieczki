import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { AttractionCards, LinkList } from '@/components/Cards';
import { citiesIn, getAttractions, getCountries, getCountry } from '@/lib/data';
import { seo } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => getCountries().map((k) => ({ kraj: k.slug }));
type P = { params: Promise<{ kraj: string }> };

export async function generateMetadata({ params }: P) {
  const k = getCountry((await params).kraj);
  if (!k) return {};
  return seo({ title: `Atrakcje ${k.loc}: bilety i wycieczki, ceny`, description: `Bilety do atrakcji i wycieczki ${k.loc}: ceny oficjalne i oferty pośredników, według regionów i miast.`, path: `/kraj/${k.slug}/` });
}

export default async function CountryPage({ params }: P) {
  const k = getCountry((await params).kraj);
  if (!k) notFound();
  const cities = citiesIn(k.slug);
  return (
    <>
      <section className="phead"><div className="wrap">
        <Crumbs items={[{ href: `/kraj/${k.slug}/`, label: k.name }]} />
        <span className="eyebrow">Kraj</span>
        <h1>Atrakcje {k.loc}: bilety i ceny</h1>
        <h2 className="h3">Regiony</h2>
        <LinkList items={k.regions.map((r) => ({ href: `/kraj/${k.slug}/${r.slug}/`, label: r.name, sub: citiesIn(k.slug, r.slug).map((c) => c.name).join(', ') }))} />
      </div></section>
      {cities.map((c) => (
        <section className="wrap section-sm" key={c.slug}>
          <div className="sec-head"><h2>{c.name}</h2><a className="link-arrow" href={`/${c.slug}/`}>Wszystkie atrakcje →</a></div>
          <AttractionCards items={getAttractions(c.slug).slice(0, 6)} />
        </section>
      ))}
    </>
  );
}
