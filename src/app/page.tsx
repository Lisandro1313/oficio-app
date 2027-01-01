import Link from "next/link";
import FormBusqueda from "@/components/FormBusqueda";
import Plano from "@/components/Plano";
import TarjetaTrabajo from "@/components/TarjetaTrabajo";
import { OficioIcon } from "@/components/icons";
import { contarPorZona, direccion } from "@/lib/buscar";
import { OFICIOS, equipos, miembrosDe, pesos, profesionales, trabajos, type Oficio } from "@/lib/data";

export default function Inicio() {
  return (
    <>
      <section className="ancho grid gap-8 py-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:py-12">
        <div>
          <h1 className="text-5xl sm:text-6xl">Gente de oficio en La Plata</h1>
          <p className="mb-6 mt-3 text-lg text-gris">
            Mirá qué trabajos hizo cada uno y cuánto costaron antes de pedir un presupuesto.
          </p>
          <FormBusqueda />
        </div>
        <Plano conteos={contarPorZona(profesionales)} enlace={(zona) => direccion({ zona })} />
      </section>

      <section className="bg-plano-claro py-8">
        <div className="ancho">
          <h2 className="text-3xl">Por oficio</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {(Object.keys(OFICIOS) as Oficio[]).map((id) => (
              <li key={id}>
                <Link
                  href={direccion({ oficio: id })}
                  className="flex min-h-12 items-center gap-2.5 rounded-sm border border-plano bg-hoja px-4 font-semibold hover:bg-plano hover:text-white"
                >
                  <OficioIcon oficio={id} size={20} />
                  {OFICIOS[id]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ancho py-12">
        <h2 className="text-4xl">Trabajos terminados</h2>
        <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {trabajos.map((t) => (
            <TarjetaTrabajo key={t.id} t={t} />
          ))}
        </ul>
      </section>

      <section className="ancho">
        <h2 className="text-4xl">Equipos para obras completas</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {equipos.map((e) => (
            <li key={e.id} className="relative border-t-4 border-plano bg-hoja p-5 hover:bg-plano-claro">
              <h3 className="text-3xl">
                <Link href={`/equipo/${e.id}`} className="after:absolute after:inset-0">
                  {e.nombre}
                </Link>
              </h3>
              <p className="mt-2">{e.descripcion}</p>
              <p className="mt-3 text-sm text-gris">
                {miembrosDe(e).length} integrantes, desde {pesos(e.precioDesde)}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
