/** El puntaje en número: se lee más rápido que cinco estrellas. */
export default function Puntaje({ valor }: { valor: number }) {
  return (
    <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
      <svg width="15" height="15" viewBox="0 0 24 24" className="fill-tinta" aria-hidden>
        <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.6 5.9 20.4l1.5-6.8L2.2 9l6.9-.7L12 2Z" />
      </svg>
      <span className="sr-only">Puntaje </span>
      {valor.toLocaleString("es-AR", { minimumFractionDigits: 1 })}
    </span>
  );
}
