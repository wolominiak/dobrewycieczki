'use client';
import { useMemo, useState, useEffect } from 'react';
import type { SearchItem } from '@/lib/data';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');

/** Wyszukiwarka po nazwie, z filtrami kraj / region / miasto / kategoria */
export default function SearchClient({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState('');
  const [kraj, setKraj] = useState('');
  const [region, setRegion] = useState('');
  const [kat, setKat] = useState('');

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQ(p.get('q') || ''); setKraj(p.get('kraj') || ''); setRegion(p.get('region') || '');
  }, []);

  const countries = useMemo(() => [...new Map(items.map((i) => [i.countrySlug, i.country])).entries()], [items]);
  const regions = useMemo(() => [...new Map(items.filter((i) => !kraj || i.countrySlug === kraj).map((i) => [i.regionSlug, i.region])).entries()], [items, kraj]);
  const cats = useMemo(() => [...new Set(items.map((i) => i.category))], [items]);

  const res = useMemo(() => {
    const t = norm(q.trim());
    return items.filter((i) =>
      (!kraj || i.countrySlug === kraj) && (!region || i.regionSlug === region) && (!kat || i.category === kat) &&
      (!t || norm([i.name, i.alt, i.city, i.country, i.region].join(' ')).includes(t)));
  }, [items, q, kraj, region, kat]);

  return (
    <div className="search">
      <div className="filters">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Np. Koloseum, Rzym, Włochy" aria-label="Szukaj" autoFocus />
        <select value={kraj} onChange={(e) => { setKraj(e.target.value); setRegion(''); }} aria-label="Kraj">
          <option value="">Wszystkie kraje</option>
          {countries.map(([s, n]) => <option key={s} value={s}>{n}</option>)}
        </select>
        <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region">
          <option value="">Wszystkie regiony</option>
          {regions.map(([s, n]) => <option key={s} value={s}>{n}</option>)}
        </select>
        <select value={kat} onChange={(e) => setKat(e.target.value)} aria-label="Rodzaj">
          <option value="">Wszystko</option>
          {cats.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <p className="muted">{res.length ? `Znaleziono: ${res.length}` : 'Brak wyników. Spróbuj innej nazwy albo wyczyść filtry.'}</p>
      <ul className="results">
        {res.map((i) => (
          <li key={i.href}>
            <a href={i.href}>
              <b>{i.name}</b>
              <small>{i.city}, {i.region}, {i.country} · {i.category}</small>
              {i.price != null && <span className="rp">od {i.price} €</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
