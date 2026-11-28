import SearchBox from '@/components/SearchBox';
export default function NotFound() {
  return (
    <section className="phead"><div className="wrap">
      <h1>Nie ma takiej strony</h1>
      <p className="lead">Poszukaj atrakcji albo wróć na <a href="/">stronę główną</a>.</p>
      <SearchBox big />
    </div></section>
  );
}
