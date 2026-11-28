import SearchClient from '@/components/SearchClient';
import { searchIndex } from '@/lib/data';
import { seo } from '@/lib/seo';

export const metadata = seo({ title: 'Szukaj biletów i wycieczek', description: 'Szukaj atrakcji po nazwie, mieście, kraju i regionie.', path: '/szukaj/', noindex: true });

export default function SearchPage() {
  return (
    <section className="phead"><div className="wrap">
      <h1>Szukaj</h1>
      <SearchClient items={searchIndex()} />
    </div></section>
  );
}
