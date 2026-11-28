import aff from '@/data/affiliate.json';
import type { Offer, SourceId } from './types';

export const SITE = { name: 'Dobre Wycieczki', domain: 'dobrewycieczki.pl', url: 'https://dobrewycieczki.pl' };

type TpProgram = { campaign_id: string; p: string; home: string };
const TP = aff.travelpayouts as { marker: string; trs: string; programs: Record<string, TpProgram> };

export const SOURCES: Record<SourceId, { name: string; note: string }> = {
  gyg: { name: 'GetYourGuide', note: 'Bezpłatne anulowanie przy większości ofert' },
  tiqets: { name: 'Tiqets', note: 'Bilety mobilne, często z audioprzewodnikiem' },
  klook: { name: 'Klook', note: 'Bilety i wycieczki, częste promocje' },
  gocity: { name: 'Go City', note: 'Karty miejskie z wieloma atrakcjami' },
  wegotrip: { name: 'WeGoTrip', note: 'Audioprzewodniki do zwiedzania na własną rękę' },
  welcomepickups: { name: 'Welcome Pickups', note: 'Transfery z lotniska' },
  kkday: { name: 'KKday', note: 'Wycieczki, głównie Azja' },
};

/** Adres u partnera (bez parametrów partnerskich) */
function target(o: Offer): string | null {
  if (o.url) return o.url;
  const q = encodeURIComponent(o.query || '');
  switch (o.source) {
    case 'gyg': return `https://www.getyourguide.pl/s/?q=${q}`;
    case 'tiqets': return TP.programs.tiqets.home;
    default: return TP.programs[o.source]?.home || null;
  }
}

/** Czy partner jest skonfigurowany (GYG zawsze, Travelpayouts po wpisaniu campaign_id i p) */
export function enabled(source: SourceId) {
  if (source === 'gyg') return true;
  const p = TP.programs[source];
  return !!(p && p.campaign_id && p.p);
}

/** Pełny link partnerski */
export function affiliateUrl(o: Offer): string | null {
  const t = target(o);
  if (!t || !enabled(o.source)) return null;
  if (o.source === 'gyg') {
    const u = new URL(t);
    u.searchParams.set('partner_id', aff.gygPartnerId);
    u.searchParams.set('cmp', aff.gygCmp);
    u.searchParams.set('locale_autoredirect_optin', 'true');
    return u.toString();
  }
  const p = TP.programs[o.source];
  const q = new URLSearchParams({ campaign_id: p.campaign_id, marker: TP.marker, p: p.p, trs: TP.trs, u: t });
  return `https://tp.media/r?${q}`;
}

/** Zamaskowany link na stronie: /go/<miasto>/<atrakcja>/<nr oferty>/ */
export const goLink = (city: string, slug: string, i: number) => `/go/${city}/${slug}/${i}/`;
export const goSearch = (q: string) => `/go/szukaj/?q=${encodeURIComponent(q)}`;

export const eur = (n: number) => `${n.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} €`;
