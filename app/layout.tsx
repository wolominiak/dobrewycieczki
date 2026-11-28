import './globals.css';
import type { Metadata, Viewport } from 'next';
import Logo from '@/components/Logo';
import SearchBox from '@/components/SearchBox';
import { SITE } from '@/lib/affiliate';
import { seo } from '@/lib/seo';
import { getCities, getCountries } from '@/lib/data';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...seo({
    title: 'Bilety do atrakcji i wycieczki: porównanie cen',
    description: 'Porównaj ceny biletów do atrakcji i wycieczek: oficjalna kasa, GetYourGuide, Tiqets, Klook. Sprawdź, gdzie kupić taniej i za co dopłacasz u pośrednika.',
    path: '/',
  }),
  icons: { icon: '/favicon.svg' },
};
export const viewport: Viewport = { themeColor: '#12372a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cities = getCities();
  return (
    <html lang="pl">
      <body>
        <header className="hdr">
          <div className="wrap hdr-in">
            <Logo />
            <nav className="nav" aria-label="Główna nawigacja">
              {cities.slice(0, 5).map((c) => <a key={c.slug} href={`/${c.slug}/`}>{c.name}</a>)}
              <a href="/kraj/">Kraje</a>
            </nav>
            <div className="hdr-right"><SearchBox placeholder="Szukaj atrakcji..." /></div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="ftr">
          <div className="wrap ftr-grid">
            <div>
              <Logo />
              <p>Porównujemy ceny biletów do atrakcji i wycieczek u oficjalnych sprzedawców i pośredników, żeby było widać, gdzie kupić taniej i co dostajesz w cenie.</p>
            </div>
            <div>
              <h4>Miasta</h4>
              <ul>{cities.map((c) => <li key={c.slug}><a href={`/${c.slug}/`}>Atrakcje {c.gen}</a></li>)}</ul>
            </div>
            <div>
              <h4>Kraje</h4>
              <ul>{getCountries().map((c) => <li key={c.slug}><a href={`/kraj/${c.slug}/`}>{c.name}</a></li>)}</ul>
            </div>
            <div>
              <h4>Serwis</h4>
              <ul>
                <li><a href="/szukaj/">Wyszukiwarka</a></li>
                <li><a href="/o-serwisie/">O serwisie</a></li>
                <li><a href="/polityka-prywatnosci/">Polityka prywatności</a></li>
                <li><a href="https://lecimynawakacje.pl/">Gdzie na wakacje? lecimynawakacje.pl</a></li>
              </ul>
            </div>
          </div>
          <div className="wrap ftr-bottom">© {new Date().getFullYear()} dobrewycieczki.pl · Linki do partnerów są linkami afiliacyjnymi.</div>
        </footer>
      </body>
    </html>
  );
}
