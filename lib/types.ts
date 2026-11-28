export type Region = { slug: string; name: string; loc: string };
export type Country = { slug: string; name: string; loc: string; regions: Region[] };

export type SourceId = 'gyg' | 'tiqets' | 'klook' | 'gocity' | 'wegotrip' | 'welcomepickups' | 'kkday';

/** Oferta jednego partnera dla atrakcji. Cena opcjonalna: wpisujemy tylko sprawdzoną. */
export type Offer = {
  source: SourceId;
  title: string;
  type: 'bilet' | 'wycieczka' | 'audio' | 'karta' | 'transfer';
  /** Fraza wyszukiwania u partnera albo pełny adres produktu */
  query?: string;
  url?: string;
  priceFrom?: number;
  checked?: string;
  perks?: string[];
};

export type Faq = { q: string; a: string };

export type Attraction = {
  slug: string;
  name: string;
  alt?: string;
  city: string;
  category: 'zabytki' | 'muzea' | 'wycieczki' | 'widoki';
  lead: string;
  duration: string;
  official?: { price: number; note: string; url: string; checked: string };
  free?: string;
  body: string[];
  tips: string[];
  offers: Offer[];
  faq: Faq[];
  guide?: string;
};

export type City = {
  slug: string;
  name: string;
  loc: string;
  gen: string;
  country: string;
  region: string;
  lead: string;
  intro: string[];
  transfer: string;
  pass: string;
  /** Strona karty Go City dla miasta (jeśli istnieje) */
  gocity?: string;
  faq: Faq[];
};
