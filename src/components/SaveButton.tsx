"use client";

import { HeartIcon } from "@/components/icons";
import { useSaved } from "@/lib/useSaved";

export default function SaveButton({ id, nombre }: { id: string; nombre: string }) {
  const { ids, toggle } = useSaved();
  const guardado = ids.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={guardado}
      aria-label={`Guardar a ${nombre}`}
      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border bg-hoja hover:border-tinta ${
        guardado ? "border-plano text-plano" : "border-linea text-gris"
      }`}
    >
      <HeartIcon size={21} filled={guardado} />
    </button>
  );
}
