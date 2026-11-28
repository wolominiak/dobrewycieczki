import SearchBox from '@/components/SearchBox';
import { AttractionCards, LinkList } from '@/components/Cards';
import { allAttractions, getCities, getCountries } from '@/lib/data';

export default function Home() {
  const top = allAttractions().slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="eyebrow">Porównywarka biletów i wycieczek</span>
          <h1>Kup bilet do atrakcji tam, gdzie <em>naprawdę</em> się opłaca</h1>
          <p className="lead">Cena w oficjalnej kasie obok ofert GetYourGuide, Tiqets i Klook. Od razu widzisz, ile dopłacasz u pośrednika i co dostajesz w zamian.</p>
          <SearchBox big />
        </div>
      </section>

      <section className="wrap section">
        <div className="sec-head"><div><span className="eyebrow">Najpopularniejsze</span><h2>Bilety, o które pytacie najczęściej</h2></div></div>
        <AttractionCards items={top} />
      </section>

      <section className="wrap section-sm">
        <div className="sec-head"><div><span className="eyebrow">Miasta</span><h2>Wybierz miasto</h2></div><a className="link-arrow" href="/kraj/">Wszystkie kraje →</a></div>
        <LinkList items={getCities().map((c) => ({ href: `/${c.slug}/`, label: c.name, sub: `${getCountries().find((k) => k.slug === c.country)?.name}` }))} />
      </section>

      <section className="wrap section how">
        <div><b>1</b><h3>Cena oficjalna</h3><p>Sprawdzamy, ile kosztuje bilet w kasie obiektu i na jego stronie.</p></div>
        <div><b>2</b><h3>Oferty pośredników</h3><p>Bilety z anulowaniem, audioprzewodnikiem albo przewodnikiem po polsku.</p></div>
        <div><b>3</b><h3>Twój wybór</h3><p>Taniej oficjalnie, wygodniej u pośrednika. Decydujesz, wiedząc, za co płacisz.</p></div>
      </section>
    </>
  );
}
