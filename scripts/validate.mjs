// Sprawdza spójność danych: miasto ma kraj i region z data/geo.json, atrakcja ma miasto.
import fs from 'fs';
const geo = JSON.parse(fs.readFileSync('data/geo.json', 'utf8'));
const errs = [];
const cities = fs.readdirSync('content/cities').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync('content/cities/' + f, 'utf8')));
const reserved = ['kraj', 'szukaj', 'go', 'o-serwisie', 'polityka-prywatnosci'];
for (const c of cities) {
  const k = geo.countries.find((x) => x.slug === c.country);
  if (!k) errs.push(`${c.slug}: brak kraju ${c.country} w geo.json`);
  else if (!k.regions.some((r) => r.slug === c.region)) errs.push(`${c.slug}: brak regionu ${c.region} w kraju ${c.country}`);
  if (reserved.includes(c.slug)) errs.push(`${c.slug}: zarezerwowany adres`);
  const dir = 'content/attractions/' + c.slug;
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    const a = JSON.parse(fs.readFileSync(dir + '/' + f, 'utf8'));
    if (a.city !== c.slug) errs.push(`${dir}/${f}: city=${a.city}`);
    if (a.slug + '.json' !== f) errs.push(`${dir}/${f}: slug=${a.slug}`);
  }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK: ${cities.length} miast`);
