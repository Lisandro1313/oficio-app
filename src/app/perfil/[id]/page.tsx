import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Puntaje from "@/components/Puntaje";
import SaveButton from "@/components/SaveButton";
import TarjetaTrabajo from "@/components/TarjetaTrabajo";
import { OficioIcon } from "@/components/icons";
import { direccion } from "@/lib/buscar";
import { OFICIOS, ZONAS, getProfesional, pesos, profesionales, trabajos } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false; // solo existen los perfiles de la lista
export const generateStaticParams = () => profesionales.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProfesional((await params).id);
  return { title: p && `${p.nombre}, ${OFICIOS[p.oficio].toLowerCase()}` };
}

export default async function Perfil({ params }: Props) {
  const p = getProfesional((await params).id);
  if (!p) notFound();

  const propios = trabajos.filter((t) => t.profId === p.id);
  const datos = [
    ["Experiencia", `${p.anios} años`],
    ["Trabajos", p.trabajos],
    ["Desde", pesos(p.precioDesde)],
    ["Garantía", p.garantia],
    ["Matrícula", p.matricula ? "Sí" : "No"],
    ["Disponible", p.disponible],
  ];

  return (
    <div className="ancho py-8">
      <Link href={direccion({ oficio: p.oficio })} className="enlace">
        Ver más de {OFICIOS[p.oficio].toLowerCase()}
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
        <div>
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-plano text-white">
              <OficioIcon oficio={p.oficio} size={34} />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="text-4xl sm:text-5xl">{p.nombre}</h1>
              <p className="mt-1 text-gris">
                {OFICIOS[p.oficio]} en {ZONAS[p.zona]}
              </p>
              <Puntaje valor={p.puntaje} />
            </div>
            <SaveButton id={p.id} nombre={p.nombre} />
          </div>

          <p className="mt-5 max-w-prose text-lg">{p.bio}</p>
          <h2 className="mt-6 text-2xl">Qué hace</h2>
          <ul className="mt-2 list-inside list-disc marker:text-plano">
            {p.especialidades.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>

        <aside className="self-start border-t-4 border-plano bg-hoja p-5">
          <dl>
            {datos.map(([nombre, valor]) => (
              <div key={nombre} className="flex justify-between gap-4 border-b border-linea py-2">
                <dt className="text-gris">{nombre}</dt>
                <dd className="text-right font-semibold">{valor}</dd>
              </div>
            ))}
          </dl>
          <Link href={`/presupuesto?para=${p.id}`} className="boton mt-5 w-full">
            Pedir presupuesto
          </Link>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="text-3xl">Trabajos</h2>
        {propios.length === 0 ? (
          <p className="mt-3 text-gris">Todavía no publicó fotos de sus trabajos.</p>
        ) : (
          <ul className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {propios.map((t) => (
              <TarjetaTrabajo key={t.id} t={t} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
