"use server";

import { validarPedido, type Errores, type Resumen } from "@/lib/pedido";

export type Estado = {
  errores?: Errores;
  valores?: { detalle: string; zona: string; plazo: string };
  resumen?: Resumen;
};

/**
 * Corre en el servidor. Valida y devuelve un resumen: no guarda ni envía nada,
 * y tampoco escribe el pedido en el registro.
 */
export async function pedirPresupuesto(_anterior: Estado, form: FormData): Promise<Estado> {
  const resultado = validarPedido({
    para: form.get("para"),
    detalle: form.get("detalle"),
    zona: form.get("zona"),
    plazo: form.get("plazo"),
  });
  if (resultado.ok) return { resumen: resultado.resumen };

  // Se devuelve lo escrito para no perderlo al mostrar los errores.
  const texto = (campo: string) => String(form.get(campo) ?? "");
  return {
    errores: resultado.errores,
    valores: { detalle: texto("detalle"), zona: texto("zona"), plazo: texto("plazo") },
  };
}
