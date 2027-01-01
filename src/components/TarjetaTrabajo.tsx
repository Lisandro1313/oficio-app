import Image from "next/image";
import Link from "next/link";
import { ZONAS, type Trabajo } from "@/lib/data";

export default function TarjetaTrabajo({ t }: { t: Trabajo }) {
  return (
    <li className="relative">
      {/* 3:2 es la proporción de las fotos: se ven enteras, sin recorte */}
      <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-linea">
        <Image
          src={t.foto.src}
          alt={t.foto.alt}
          fill
          sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 text-2xl">
        <Link href={`/trabajo/${t.id}`} className="after:absolute after:inset-0 hover:underline">
          {t.titulo}
        </Link>
      </h3>
      <p className="mt-1 text-gris">
        {ZONAS[t.zona]}, {t.duracion}
      </p>
      <p className="font-semibold">{t.precio}</p>
    </li>
  );
}
