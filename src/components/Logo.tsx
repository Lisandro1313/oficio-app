export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden>
        <rect width="40" height="40" rx="4" className="fill-senal" />
        {/* Casco de obra */}
        <path d="M11 25a9 9 0 0 1 18 0Z" className="fill-tinta" />
        <rect x="7" y="25" width="26" height="4" rx="1" className="fill-tinta" />
        <path d="M20 17v-4.5" className="stroke-tinta" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      <span className="font-titulo text-3xl font-bold leading-none">Oficio</span>
    </span>
  );
}
