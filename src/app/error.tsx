"use client";

export default function ErrorGeneral({ reset }: { reset: () => void }) {
  return (
    <div className="ancho max-w-2xl py-16">
      <h1 className="text-5xl">Algo falló</h1>
      <p className="mt-3 text-lg">No pudimos mostrar esta página.</p>
      <button onClick={reset} className="boton mt-6">
        Probar de nuevo
      </button>
    </div>
  );
}
