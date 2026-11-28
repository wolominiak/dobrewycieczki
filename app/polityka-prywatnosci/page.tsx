import { seo } from '@/lib/seo';
export const metadata = seo({ title: 'Polityka prywatności', description: 'Polityka prywatności serwisu dobrewycieczki.pl.', path: '/polityka-prywatnosci/' });
export default function Privacy() {
  return (
    <section className="phead"><div className="wrap prose">
      <h1>Polityka prywatności</h1>
      <p>Serwis nie wymaga rejestracji i nie zbiera danych osobowych w formularzach.</p>
      <p>Na stronach znajdują się linki partnerów: GetYourGuide oraz programów dostępnych przez Travelpayouts (Tiqets, Klook, Go City, WeGoTrip, Welcome Pickups, KKday). Po kliknięciu partner może zapisać w przeglądarce plik cookie, aby przypisać rezerwację do naszego serwisu. Zasady przetwarzania danych przez partnerów opisują ich własne polityki prywatności.</p>
      <p>Administrator: Gjafaland ehf., Aðalstræti 24, Ísafjörður, Islandia.</p>
    </div></section>
  );
}
