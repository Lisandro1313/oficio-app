import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FichaProfesional from "@/components/FichaProfesional";
import { equipos, getEquipo, miembrosDe, pesos } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => equipos.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getEquipo((await params).id)?.nombre };
}

export default async function DetalleEquipo({ params }: Props) {
  const equipo = getEquipo((await params).id);
  if (!equipo) notFound();
  const miembros = miembrosDe(equipo);

  return (
    <div className="ancho max-w-4xl py-8">
      <h1 className="text-5xl">{equipo.nombre}</h1>
      <p className="mt-4 max-w-prose text-lg">{equipo.descripcion}</p>
      <p className="mt-2 text-gris">Trabajos desde {pesos(equipo.precioDesde)}</p>
      <Link href={`/presupuesto?para=${equipo.id}`} className="boton mt-5">
        Pedir presupuesto
      </Link>

      <h2 className="mt-12 text-3xl">{miembros.length} integrantes</h2>
      <ul className="mt-4 border-b border-linea">
        {miembros.map((p) => (
          <FichaProfesional key={p.id} p={p} />
        ))}
      </ul>
    </div>
  );
}
