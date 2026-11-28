# dobrewycieczki.pl

Porównywarka cen biletów do atrakcji i wycieczek. Next.js (App Router, SSG) na Vercel.

## Adresy
- `/rzym/` miasto, `/rzym/koloseum/` atrakcja
- `/kraj/wlochy/` kraj, `/kraj/wlochy/lacjum/` region
- `/szukaj/` wyszukiwarka z filtrami kraj / region / rodzaj
- `/go/<miasto>/<atrakcja>/<nr oferty>/` zamaskowane linki partnerskie

## Dane
- `data/geo.json` kraje i regiony
- `content/cities/<miasto>.json` miasto (kraj, region, transfer, karta miejska)
- `content/attractions/<miasto>/<atrakcja>.json` atrakcja: cena oficjalna, opis, oferty partnerów
- `data/affiliate.json` GetYourGuide i programy Travelpayouts (marker, trs, campaign_id, p)

Nowe miasto: dopisz kraj/region w geo.json, dodaj plik miasta i katalog z atrakcjami.
Program Travelpayouts bez `campaign_id` i `p` jest ukryty na stronie.
Oferta może mieć `url` (konkretny produkt) albo `query` (wyszukiwanie), a `priceFrom` tylko po sprawdzeniu ceny.

Build blokują długie myślniki (scripts/check-dashes.mjs) i błędy w danych (scripts/validate.mjs).
