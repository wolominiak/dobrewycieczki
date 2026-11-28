import { notFound } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import Faq from '@/components/Faq';
import Offers from '@/components/Offers';
import { AttractionCards } from '@/components/Cards';
import { allAttractions, getAttraction, getAttractions, getCity, getCountry, CATEGORY } from '@/lib/data';
import { eur } from '@/lib/affiliate';
import { seo } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => allAttractions().map((a) => ({ miasto: a.city, atrakcja: a.slug }));

type P = { params: Promise<{ miasto: string; atrakcja: string }> };

const isTour = (c: string) => c === 'wycieczki';

export async function generateMetadata({ params }: P) {
  const { miasto, atrakcja } = await params;
  const a = getAttraction(miasto, atrakcja);
  if (!a) return {};
  const title = isTour(a.category) ? `${a.name}: wycieczki i ceny, porównanie` : `${a.name} bilety: ceny i gdzie kupić taniej`;
  return seo({ title, description: a.lead, path: `/${miasto}/${atrakcja}/` });
}

export default async function AttractionPage({ params }: P) {
  const { miasto, atrakcja } = await params;
  const a = getAttraction(miasto, atrakcja);
  const c = getCity(miasto);
  if (!a || !c) notFound();
  const k = getCountry(c.country)!;
  const more = getAttractions(c.slug).filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <Crumbs items={[{ href: `/kraj/${k.slug}/`, label: k.name }, { href: `/${c.slug}/`, label: c.name }, { href: `/${c.slug}/${a.slug}/`, label: a.name }]} />
          <span className="eyebrow">{CATEGORY[a.category]} · {c.name}</span>
          <h1>{isTour(a.category) ? a.name : <>{a.name}: bilety i ceny</>}</h1>
          <p className="lead">{a.lead}</p>
          <div className="facts">
            {a.official && <div><small>Cena oficjalna</small><b>{eur(a.official.price)}</b></div>}
            <div><small>Czas zwiedzania</small><b>{a.duration}</b></div>
            {a.free && <div><small>Bezpłatnie</small><b>{a.free}</b></div>}
          </div>
          <a className="btn" href="#ceny">Porównaj oferty ↓</a>
        </div>
      </section>

      <div className="wrap section-sm">
        <Offers a={a} />
      </div>

      <section className="wrap section-sm prose">
        <h2>Co warto wiedzieć przed zakupem</h2>
        {a.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        <h3>Praktyczne wskazówki</h3>
        <ul className="tips">{a.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        {a.guide && <p className="guide">Szukasz opisu, co zobaczyć na miejscu? <a href={a.guide}>Przewodnik na lecimynawakacje.pl →</a></p>}
        <Faq items={a.faq} />
      </section>

      {more.length > 0 && (
        <section className="wrap section-sm">
          <div className="sec-head"><h2>Inne atrakcje: {c.name}</h2><a className="link-arrow" href={`/${c.slug}/`}>Wszystkie →</a></div>
          <AttractionCards items={more} />
        </section>
      )}
    </>
  );
}
