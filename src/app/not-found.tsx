import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="ancho max-w-2xl py-16">
      <h1 className="text-5xl">Esta página no existe</h1>
      <p className="mt-3 text-lg">Puede que el enlace esté mal copiado.</p>
      <Link href="/buscar" className="boton mt-6">
        Buscar un oficio
      </Link>
    </div>
  );
}
