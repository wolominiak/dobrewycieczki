import { seo } from '@/lib/seo';
export const metadata = seo({ title: 'O serwisie', description: 'Jak działa porównywarka biletów i wycieczek dobrewycieczki.pl i z czego się utrzymuje.', path: '/o-serwisie/' });
export default function About() {
  return (
    <section className="phead"><div className="wrap prose">
      <h1>O serwisie</h1>
      <p>dobrewycieczki.pl porównuje ceny biletów do atrakcji i wycieczek. Przy każdej atrakcji pokazujemy cenę w oficjalnej kasie oraz oferty pośredników, żeby było widać, ile kosztuje wygoda: bezpłatne anulowanie, audioprzewodnik czy przewodnik po polsku.</p>
      <p>Serwis utrzymuje się z linków partnerskich (GetYourGuide oraz programy Travelpayouts: Tiqets, Klook, Go City, WeGoTrip, Welcome Pickups, KKday). Gdy zarezerwujesz coś przez nasz link, dostajemy prowizję. Cena dla Ciebie jest taka sama jak przy wejściu bezpośrednio na stronę partnera. Linki do oficjalnych stron obiektów nie są partnerskie.</p>
      <p>Ceny oficjalne sprawdzamy ręcznie i podajemy datę sprawdzenia. Przed wyjazdem zawsze potwierdź cenę i godziny otwarcia u sprzedawcy.</p>
    </div></section>
  );
}
