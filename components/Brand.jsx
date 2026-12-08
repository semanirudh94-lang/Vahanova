export default function Brand({ markClass = "h-8 w-8", textClass = "text-lg" }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5">
      <svg
        viewBox="0 0 48 48"
        role="img"
        aria-label="Vahanova"
        className={`shrink-0 ${markClass}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="1" y="1" width="46" height="46" rx="14" fill="#176E70" />
        <path d="M11 14.5h6.3l6.7 18 6.7-18H37L26.8 37h-5.6L11 14.5Z" fill="#fff" />
        <path d="M33.8 9.5h5.1v5.1h-5.1z" rx="1.4" fill="#E8BD70" />
      </svg>
      <span className={`font-extrabold uppercase tracking-[0.14em] text-[#203A46] ${textClass}`}>Vahanova</span>
    </span>
  );
}
