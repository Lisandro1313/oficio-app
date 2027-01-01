import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Puntaje from "@/components/Puntaje";
import { OFICIOS, ZONAS, getProfesional, getTrabajo, trabajos } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => trabajos.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getTrabajo((await params).id)?.titulo };
}

export default async function DetalleTrabajo({ params }: Props) {
  const t = getTrabajo((await params).id);
  const prof = t && getProfesional(t.profId);
  if (!t || !prof) notFound();

  const datos = [
    ["Precio", t.precio],
    ["Duración", t.duracion],
    ["Zona", ZONAS[t.zona]],
    ["Materiales", t.materiales],
  ];

  return (
    <article className="ancho grid gap-8 py-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
      <figure>
        <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-linea">
          <Image
            src={t.foto.src}
            alt={t.foto.alt}
            fill
            preload
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-sm text-gris">Foto ilustrativa: {t.foto.credito}</figcaption>
      </figure>

      <div>
        <p className="text-gris">{OFICIOS[t.oficio]}</p>
        <h1 className="mt-1 text-4xl sm:text-5xl">{t.titulo}</h1>
        <p className="mt-4 text-lg">{t.descripcion}</p>

        <dl className="mt-5 border-t border-linea">
          {datos.map(([nombre, valor]) => (
            <div key={nombre} className="flex justify-between gap-6 border-b border-linea py-2.5">
              <dt className="text-gris">{nombre}</dt>
              <dd className="text-right font-semibold">{valor}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5">
          Lo hizo{" "}
          <Link href={`/perfil/${prof.id}`} className="enlace">
            {prof.nombre}
          </Link>
        </p>
        <Link href={`/presupuesto?para=${prof.id}&trabajo=${t.id}`} className="boton mt-4 w-full sm:w-auto">
          Pedir algo parecido
        </Link>

        <blockquote className="mt-8 border-l-4 border-senal pl-4">
          <p className="text-lg">{t.resena.texto}</p>
          <footer className="mt-2 flex gap-3 text-sm text-gris">
            <cite className="not-italic">{t.resena.autor}</cite>
            <Puntaje valor={t.resena.rating} />
          </footer>
        </blockquote>
      </div>
    </article>
  );
}
