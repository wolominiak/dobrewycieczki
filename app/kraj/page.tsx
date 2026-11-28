import Crumbs from '@/components/Crumbs';
import { LinkList } from '@/components/Cards';
import { getCountries, citiesIn } from '@/lib/data';
import { seo } from '@/lib/seo';

export const metadata = seo({ title: 'Bilety do atrakcji według krajów', description: 'Wybierz kraj i region, a potem miasto i atrakcję. Porównanie cen biletów i wycieczek u oficjalnych sprzedawców i pośredników.', path: '/kraj/' });

export default function Countries() {
  return (
    <section className="phead"><div className="wrap">
      <Crumbs items={[{ href: '/kraj/', label: 'Kraje' }]} />
      <h1>Kraje</h1>
      <LinkList items={getCountries().map((k) => ({ href: `/kraj/${k.slug}/`, label: k.name, sub: `Miasta: ${citiesIn(k.slug).map((c) => c.name).join(', ') || 'wkrótce'}` }))} />
    </div></section>
  );
}
