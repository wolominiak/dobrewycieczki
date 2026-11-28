export default function SearchBox({ placeholder = 'Miasto, kraj lub atrakcja, np. Koloseum', big }: { placeholder?: string; big?: boolean }) {
  return (
    <form action="/szukaj/" className={big ? 'sbox big' : 'sbox'} role="search">
      <input name="q" type="search" placeholder={placeholder} aria-label="Szukaj" />
      <button className="btn" type="submit">Szukaj</button>
    </form>
  );
}
