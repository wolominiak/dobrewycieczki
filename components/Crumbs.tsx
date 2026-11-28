import { SITE } from '@/lib/affiliate';

export type Crumb = { href: string; label: string };

export default function Crumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: '/', label: 'Start' }, ...items];
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: SITE.url + c.href })),
  };
  return (
    <nav className="crumbs" aria-label="Ścieżka">
      {all.map((c, i) => (
        <span key={c.href}>{i < all.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</span>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
