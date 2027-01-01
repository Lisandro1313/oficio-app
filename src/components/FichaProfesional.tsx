import Link from "next/link";
import { OFICIOS, ZONAS, pesos, type Profesional } from "@/lib/data";
import { OficioIcon } from "@/components/icons";
import Puntaje from "@/components/Puntaje";
import SaveButton from "@/components/SaveButton";

export default function FichaProfesional({ p }: { p: Profesional }) {
  return (
    <li className="relative flex gap-4 border-t border-linea bg-hoja p-4 hover:bg-plano-claro sm:p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-plano text-white">
        <OficioIcon oficio={p.oficio} size={24} />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="text-2xl">
          {/* after:inset-0 hace que toda la ficha lleve al perfil */}
          <Link href={`/perfil/${p.id}`} className="after:absolute after:inset-0">
            {p.nombre}
          </Link>
        </h3>
        <p className="text-gris">
          {OFICIOS[p.oficio]} en {ZONAS[p.zona]}
        </p>
        <p className="mt-1.5">{p.especialidades.join(" · ")}</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <Puntaje valor={p.puntaje} />
          <span>Desde {pesos(p.precioDesde)}</span>
          {p.matricula && <span className="font-semibold text-plano">Con matrícula</span>}
        </p>
      </div>

      <SaveButton id={p.id} nombre={p.nombre} />
    </li>
  );
}
