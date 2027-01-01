import type { Metadata } from "next";
import Link from "next/link";
import FichaProfesional from "@/components/FichaProfesional";
import FormBusqueda from "@/components/FormBusqueda";
import Plano from "@/components/Plano";
import { buscar, completar, contarPorZona, direccion, leerFiltros } from "@/lib/buscar";
import { OFICIOS, ZONAS } from "@/lib/data";

export const metadata: Metadata = { title: "Buscar" };

export default async function Buscar({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filtros = leerFiltros(await searchParams);
  const aplicados = completar(filtros);
  const resultados = buscar(aplicados);

  // El plano cuenta todas las zonas, no solo la elegida.
  const conteos = contarPorZona(buscar({ ...aplicados, zona: null }));

  // Qué se entendió del texto, para que se pueda corregir.
  const leido = [
    !filtros.oficio && aplicados.oficio && OFICIOS[aplicados.oficio],
    !filtros.zona && aplicados.zona && ZONAS[aplicados.zona],
  ].filter(Boolean);

  const titulo = [
    aplicados.oficio ? OFICIOS[aplicados.oficio] : "Todos los oficios",
    aplicados.zona && `en ${ZONAS[aplicados.zona]}`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ancho grid gap-x-10 gap-y-8 py-8 lg:grid-cols-[340px_1fr]">
      <div>
        {/* key: al cambiar los filtros desde el plano, el formulario se rearma */}
        <FormBusqueda key={direccion(filtros)} filtros={filtros} />
      </div>

      <section aria-labelledby="titulo" className="min-w-0 lg:row-span-2">
        <h1 id="titulo" className="text-4xl">
          {titulo}
        </h1>
        <p className="mt-1 text-gris">
          {resultados.length === 1 ? "1 resultado." : `${resultados.length} resultados, por puntaje.`}
          {leido.length > 0 && ` Del texto leímos: ${leido.join(" y ")}.`}
        </p>

        {resultados.length > 0 ? (
          <ul className="mt-5 border-b border-linea">
            {resultados.map((p) => (
              <FichaProfesional key={p.id} p={p} />
            ))}
          </ul>
        ) : (
          <div className="mt-5 border-l-4 border-senal bg-hoja p-5">
            <p className="font-semibold">No hay nadie con esos filtros.</p>
            <p className="mt-1">
              {aplicados.zona ? (
                <Link
                  className="enlace"
                  href={direccion({ oficio: aplicados.oficio, matricula: filtros.matricula })}
                >
                  Buscar en todas las zonas
                </Link>
              ) : (
                <Link className="enlace" href="/buscar">
                  Ver a todos
                </Link>
              )}
            </p>
          </div>
        )}
      </section>

      <Plano
        conteos={conteos}
        activa={aplicados.zona}
        enlace={(zona) => direccion({ ...filtros, oficio: aplicados.oficio, zona })}
      />
    </div>
  );
}
