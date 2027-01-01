"use client";

import Link from "next/link";
import FichaProfesional from "@/components/FichaProfesional";
import { getProfesional } from "@/lib/data";
import { useSaved } from "@/lib/useSaved";

export default function ListaGuardados() {
  const { ids, cargando } = useSaved();
  // flatMap descarta ids que ya no existen
  const guardados = ids.flatMap((id) => getProfesional(id) ?? []);

  if (cargando) return <p className="mt-6">Cargando…</p>;

  if (guardados.length === 0) {
    return (
      <div className="mt-6 border-l-4 border-senal bg-hoja p-5">
        <p className="font-semibold">Todavía no guardaste a nadie.</p>
        <p className="mt-1">
          Tocá el corazón de una ficha para encontrarla acá.{" "}
          <Link href="/buscar" className="enlace">
            Buscar
          </Link>
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-6 border-b border-linea">
      {guardados.map((p) => (
        <FichaProfesional key={p.id} p={p} />
      ))}
    </ul>
  );
}
