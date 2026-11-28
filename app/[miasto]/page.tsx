import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import { AttractionCards } from '@/components/Cards';
import { getAttractions, getCities, getCity, getCountry, getRegion } from '@/lib/data';
import { enabled, eur } from '@/lib/affiliate';
import { seo } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => getCities().map((c) => ({ miasto: c.slug }));

type P = { params: Promise<{ miasto: string }> };

export async function generateMetadata({ params }: P) {
  const c = getCity((await params).miasto);
  if (!c) return {};
  return seo({ title: `${c.name}: bilety do atrakcji i wycieczki, ceny`, description: c.lead, path: `/${c.slug}/` });
}

export default async function CityPage({ params }: P) {
  const c = getCity((await params).miasto);
  if (!c) notFound();
  const k = getCountry(c.country)!;
  const r = getRegion(c.country, c.region)!;
  const list = getAttractions(c.slug);
  const priced = list.filter((a) => a.official);
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <Crumbs items={[{ href: `/kraj/${k.slug}/`, label: k.name }, { href: `/kraj/${k.slug}/${r.slug}/`, label: r.name }, { href: `/${c.slug}/`, label: c.name }]} />
          <span className="eyebrow">{k.name}, {r.name}</span>
          <h1>Atrakcje {c.gen}: bilety i ceny</h1>
          <p className="lead">{c.lead}</p>
        </div>
      </section>

      <section className="wrap section-sm">
        <AttractionCards items={list} />
      </section>

      {priced.length > 0 && (
        <section className="wrap section-sm">
          <h2>Oficjalne ceny biletów {c.loc}</h2>
          <div className="ptable">
            {priced.map((a) => (
              <a key={a.slug} href={`/${c.slug}/${a.slug}/`}><span>{a.name}</span><small>{a.official!.note}</small><b>{eur(a.official!.price)}</b></a>
            ))}
          </div>
        </section>
      )}

      <section className="wrap section-sm prose">
        {c.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        <div className="boxes">
          <div className="box"><h3>Transfer z lotniska</h3><p>{c.transfer}</p></div>
          <div className="box"><h3>Czy opłaca się karta miejska?</h3><p>{c.pass}</p>{c.gocity && enabled('gocity') && <a className="link-arrow" href={`/go/${c.slug}/karta/0/`} rel="nofollow sponsored">Sprawdź Go City →</a>}</div>
        </div>
        <Faq items={c.faq} />
      </section>
    </>
  );
}
