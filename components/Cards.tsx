import type { Attraction } from '@/lib/types';
import { CATEGORY } from '@/lib/data';
import { eur } from '@/lib/affiliate';

export function AttractionCards({ items }: { items: Attraction[] }) {
  return (
    <div className="cards">
      {items.map((a) => (
        <a key={a.slug} href={`/${a.city}/${a.slug}/`} className="card">
          <span className="tag">{CATEGORY[a.category]}</span>
          <h3>{a.name}</h3>
          <p>{a.lead}</p>
          <div className="card-f">
            <span>{a.official ? <>Oficjalnie <b>{eur(a.official.price)}</b></> : a.free ? 'Wejście bezpłatne lub z ofert' : 'Zobacz oferty'}</span>
            <span className="arrow" aria-hidden="true">→</span>
          </div>
        </a>
      ))}
    </div>
  );
}

export function LinkList({ items }: { items: { href: string; label: string; sub?: string }[] }) {
  return (
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}><a href={l.href}><b>{l.label}</b>{l.sub && <small>{l.sub}</small>}</a></li>
      ))}
    </ul>
  );
}
