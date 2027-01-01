import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEquipo, getProfesional, getTrabajo } from "@/lib/data";
import FormPedido from "./FormPedido";

export const metadata: Metadata = { title: "Pedir presupuesto" };

export default async function Presupuesto({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { para, trabajo } = await searchParams;
  const id = typeof para === "string" ? para : "";
  const destino = getProfesional(id) ?? getEquipo(id);
  if (!destino) notFound();

  const modelo = typeof trabajo === "string" ? getTrabajo(trabajo) : undefined;

  return (
    <div className="ancho max-w-2xl py-8">
      <h1 className="text-4xl sm:text-5xl">Pedir presupuesto a {destino.nombre}</h1>
      <FormPedido para={id} detalleInicial={modelo ? `Quiero algo parecido a "${modelo.titulo}". ` : ""} />
    </div>
  );
}
