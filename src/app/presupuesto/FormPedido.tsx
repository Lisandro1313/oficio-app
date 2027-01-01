"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { ZONAS } from "@/lib/data";
import { MAX_DETALLE, PLAZOS } from "@/lib/pedido";
import { pedirPresupuesto, type Estado } from "./acciones";

export default function FormPedido({ para, detalleInicial }: { para: string; detalleInicial: string }) {
  const [estado, accion, enviando] = useActionState<Estado, FormData>(pedirPresupuesto, {});
  const { errores = {}, valores, resumen } = estado;
  const aviso = useRef<HTMLDivElement>(null);

  // Después de enviar, el foco va al resultado: así lo lee un lector de pantalla.
  useEffect(() => {
    if (estado.resumen || estado.errores) aviso.current?.focus();
  }, [estado]);

  if (resumen) {
    return (
      <div ref={aviso} tabIndex={-1} className="mt-6 border-t-4 border-plano bg-hoja p-5">
        <h2 className="text-3xl">El pedido está completo</h2>
        <p className="mt-2">
          Como es una demo, termina acá: no se envió a nadie ni quedó guardado. Esto es lo que recibiría{" "}
          {resumen.para}:
        </p>
        <dl className="mt-4 grid gap-3">
          <div>
            <dt className="text-sm text-gris">Trabajo</dt>
            <dd className="whitespace-pre-line break-words">{resumen.detalle}</dd>
          </div>
          <div>
            <dt className="text-sm text-gris">Zona</dt>
            <dd>{resumen.zona}</dd>
          </div>
          <div>
            <dt className="text-sm text-gris">Para cuándo</dt>
            <dd>{resumen.plazo}</dd>
          </div>
        </dl>
        <Link href="/buscar" className="boton mt-6">
          Volver a buscar
        </Link>
      </div>
    );
  }

  const mensajes = Object.values(errores);

  return (
    // noValidate: los errores los decide el servidor y se ven siempre igual
    <form action={accion} noValidate className="mt-6 grid gap-6">
      <p className="text-gris">Es una demo: no pongas nombres, teléfonos ni direcciones.</p>

      {mensajes.length > 0 && (
        <div ref={aviso} tabIndex={-1} className="border-l-4 border-alerta bg-hoja p-4">
          <p className="font-semibold">Falta corregir:</p>
          <ul className="list-inside list-disc">
            {mensajes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      <input type="hidden" name="para" value={para} />

      <div className="grid gap-1">
        <label htmlFor="detalle" className="font-medium">
          ¿Qué hay que hacer?
        </label>
        <textarea
          id="detalle"
          name="detalle"
          rows={5}
          maxLength={MAX_DETALLE}
          defaultValue={valores?.detalle ?? detalleInicial}
          aria-invalid={!!errores.detalle}
          aria-describedby="detalle-error"
          className="campo py-2.5 aria-invalid:border-alerta"
        />
        <p id="detalle-error" className="text-alerta">
          {errores.detalle}
        </p>
      </div>

      <div className="grid gap-1">
        <label htmlFor="zona" className="font-medium">
          Zona
        </label>
        {/* key: React no actualiza el valor inicial de un select ya dibujado */}
        <select
          key={valores?.zona}
          id="zona"
          name="zona"
          defaultValue={valores?.zona ?? ""}
          aria-invalid={!!errores.zona}
          aria-describedby="zona-error"
          className="campo aria-invalid:border-alerta"
        >
          <option value="">Elegí una zona</option>
          {Object.entries(ZONAS).map(([id, nombre]) => (
            <option key={id} value={id}>
              {nombre}
            </option>
          ))}
        </select>
        <p id="zona-error" className="text-alerta">
          {errores.zona}
        </p>
      </div>

      <fieldset aria-describedby="plazo-error">
        <legend className="font-medium">¿Para cuándo?</legend>
        <div key={valores?.plazo} className="mt-1 flex flex-wrap gap-x-6">
          {Object.entries(PLAZOS).map(([id, nombre]) => (
            <label key={id} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name="plazo"
                value={id}
                defaultChecked={valores?.plazo === id}
                className="h-5 w-5 accent-plano"
              />
              {nombre}
            </label>
          ))}
        </div>
        <p id="plazo-error" className="text-alerta">
          {errores.plazo}
        </p>
      </fieldset>

      <button disabled={enviando} className="boton disabled:opacity-60">
        {enviando ? "Revisando…" : "Revisar pedido"}
      </button>
    </form>
  );
}
