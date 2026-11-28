export default function Logo() {
  return (
    <a href="/" className="logo" aria-label="Dobre Wycieczki - strona główna">
      <span className="logo-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9a2 2 0 0 0 2-2V6h14v1a2 2 0 0 0 0 4v1a2 2 0 0 0 0 4v1H5v-1a2 2 0 0 0-2-2" />
          <path d="M9 6v12" strokeDasharray="2 2" />
        </svg>
      </span>
      <span>dobre<b>wycieczki</b></span>
    </a>
  );
}
