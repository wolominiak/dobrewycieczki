import type { Attraction } from '@/lib/types';
import { SOURCES, enabled, eur, goLink } from '@/lib/affiliate';

const TYPE: Record<string, string> = { bilet: 'Bilet', wycieczka: 'Z przewodnikiem', audio: 'Audioprzewodnik', karta: 'Karta miejska', transfer: 'Transfer' };

/** Porównanie: oficjalna cena + oferty partnerów (tylko skonfigurowanych) */
export default function Offers({ a }: { a: Attraction }) {
  const list = a.offers.map((o, i) => ({ o, i })).filter(({ o }) => enabled(o.source));
  return (
    <section className="offers" id="ceny">
      <h2>Porównanie: gdzie kupić bilety</h2>
      <div className="otable" role="table">
        {a.official && (
          <div className="orow official" role="row">
            <div className="osrc"><b>Oficjalna strona</b><small>Kasa obiektu</small></div>
            <div className="owhat"><span className="otype">Bilet</span>{a.official.note}</div>
            <div className="oprice"><small>cena</small><b>{eur(a.official.price)}</b></div>
            <a className="btn btn-ghost" href={a.official.url} target="_blank" rel="noopener nofollow">Strona oficjalna</a>
          </div>
        )}
        {!a.official && a.free && (
          <div className="orow official" role="row">
            <div className="osrc"><b>Bez biletu</b><small>Na miejscu</small></div>
            <div className="owhat">{a.free}</div>
            <div className="oprice"><b>0 €</b></div>
            <span />
          </div>
        )}
        {list.map(({ o, i }) => (
          <div className="orow" role="row" key={i}>
            <div className="osrc"><b>{SOURCES[o.source].name}</b><small>{SOURCES[o.source].note}</small></div>
            <div className="owhat">
              <span className="otype">{TYPE[o.type]}</span>{o.title}
              {o.perks && <span className="perks">{o.perks.map((p) => <i key={p}>{p}</i>)}</span>}
            </div>
            <div className="oprice">{o.priceFrom ? <><small>od</small><b>{eur(o.priceFrom)}</b></> : <small>cena zależy od dnia</small>}</div>
            <a className="btn" href={goLink(a.city, a.slug, i)} target="_blank" rel="nofollow sponsored noopener">Sprawdź cenę</a>
          </div>
        ))}
      </div>
      <p className="note">
        {a.official && <>Cena oficjalna sprawdzona: {a.official.checked.split('-').reverse().join('.')}. </>}
        Pośrednicy stosują ceny dynamiczne, zależne od dnia i godziny. Linki do partnerów są linkami afiliacyjnymi: przy rezerwacji dostajemy prowizję, a Ty płacisz tyle samo.
      </p>
    </section>
  );
}
