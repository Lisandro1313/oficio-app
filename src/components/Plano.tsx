import Link from "next/link";
import { ZONAS, type Zona } from "@/lib/data";

// Dónde va cada zona, en porcentaje del ancho y del alto del dibujo.
const LUGARES: Record<Zona, [number, number]> = {
  casco: [54, 52],
  tolosa: [27, 27],
  gonnet: [18, 47],
  "city-bell": [14, 67],
  "los-hornos": [60, 92],
  "villa-elvira": [85, 36],
  altos: [85, 68],
  berisso: [66, 9],
};

/**
 * Esquema de La Plata: el cuadrado con sus diagonales y las zonas alrededor.
 * Cada zona es un enlace, así funciona con teclado y sin JavaScript.
 */
export default function Plano({
  conteos,
  activa,
  enlace,
}: {
  conteos: Record<Zona, number>;
  activa?: Zona | null;
  enlace: (zona: Zona) => string;
}) {
  const calles = [1, 2, 3, 4, 5]; // avenidas del casco, cada sexto del lado

  return (
    <nav aria-label="Zonas en el plano" className="sobre-azul relative aspect-[6/5] w-full overflow-hidden rounded-sm bg-plano">
      <svg viewBox="0 0 600 500" className="absolute inset-0 h-full w-full stroke-white" fill="none" aria-hidden>
        {/* Salidas de la ciudad */}
        <g strokeOpacity="0.3" strokeWidth="1.5">
          <path d="M224 160 L60 230 L0 350 M224 360 L90 420 M424 160 L600 100 M424 360 L600 400 M324 160 L400 0 M324 360 L370 500" />
        </g>
        {/* Casco: el lado del cuadrado mide 200 */}
        <g transform="translate(224 160)">
          <g strokeOpacity="0.35" strokeWidth="1">
            {calles.map((n) => (
              <path key={n} d={`M${(n * 200) / 6} 0 V200 M0 ${(n * 200) / 6} H200`} />
            ))}
          </g>
          <path d="M0 0 L200 200 M200 0 L0 200 M100 0 L200 100 L100 200 L0 100 Z" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect width="200" height="200" strokeWidth="2.5" />
        </g>
      </svg>

      {(Object.keys(ZONAS) as Zona[]).map((zona) => {
        const [x, y] = LUGARES[zona];
        return (
          <Link
            key={zona}
            href={enlace(zona)}
            aria-current={zona === activa ? "true" : undefined}
            aria-label={`${ZONAS[zona]}, ${conteos[zona]} ${conteos[zona] === 1 ? "profesional" : "profesionales"}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            className={`absolute flex min-h-8 max-w-28 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-sm px-2 py-1 text-[13px] font-semibold leading-tight sm:max-w-none ${
              zona === activa ? "bg-senal text-tinta" : "bg-tinta text-white hover:bg-white hover:text-tinta"
            }`}
          >
            {ZONAS[zona]}
            <span className="tabular-nums opacity-75">{conteos[zona]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
