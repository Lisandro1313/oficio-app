import type { Metadata } from "next";
import ListaGuardados from "./ListaGuardados";

export const metadata: Metadata = { title: "Guardados" };

export default function Guardados() {
  return (
    <div className="ancho max-w-4xl py-8">
      <h1 className="text-5xl">Guardados</h1>
      <p className="mt-2 text-gris">Quedan solo en este navegador.</p>
      <ListaGuardados />
    </div>
  );
}
