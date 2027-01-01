import { ZONAS, esZona, getEquipo, getProfesional } from "./data.ts";

export const PLAZOS = {
  urgente: "Es urgente",
  semana: "En la semana",
  mes: "En el mes",
  "sin-apuro": "Sin apuro",
} as const;

export const MIN_DETALLE = 20;
export const MAX_DETALLE = 600;

export type Campo = "para" | "detalle" | "zona" | "plazo";
export type Errores = Partial<Record<Campo, string>>;

export type Resumen = { para: string; detalle: string; zona: string; plazo: string };

export type Resultado =
  | { ok: true; resumen: Resumen }
  | { ok: false; errores: Errores };

const EMAIL = /\S+@\S+\.\S+/;
// Ocho cifras o más, seguidas o separadas por espacios o guiones.
// Los puntos no cuentan, para no confundir un teléfono con "$12.500.000".
const TELEFONO = /\d(?:[\s-]?\d){7,}/;

/** Recibe los campos tal como llegan del formulario: pueden ser cualquier cosa. */
export function validarPedido(datos: Record<Campo, unknown>): Resultado {
  const errores: Errores = {};

  const id = typeof datos.para === "string" ? datos.para : "";
  const destino = getProfesional(id) ?? getEquipo(id);
  if (!destino) errores.para = "No encontramos a quién va dirigido el pedido.";

  const detalle = typeof datos.detalle === "string" ? datos.detalle.trim() : "";
  if (detalle.length < MIN_DETALLE) {
    errores.detalle = `Contá un poco más: al menos ${MIN_DETALLE} letras.`;
  } else if (detalle.length > MAX_DETALLE) {
    errores.detalle = `Es muy largo: hasta ${MAX_DETALLE} letras.`;
  } else if (EMAIL.test(detalle) || TELEFONO.test(detalle)) {
    errores.detalle = "Sacá el teléfono o el correo: esta demo no usa datos personales.";
  }

  const { zona, plazo } = datos;
  if (!esZona(zona)) errores.zona = "Elegí una zona de la lista.";
  if (!esPlazo(plazo)) errores.plazo = "Elegí para cuándo.";

  if (!destino || !esZona(zona) || !esPlazo(plazo) || errores.detalle) {
    return { ok: false, errores };
  }
  return {
    ok: true,
    resumen: { para: destino.nombre, detalle, zona: ZONAS[zona], plazo: PLAZOS[plazo] },
  };
}

const esPlazo = (v: unknown): v is keyof typeof PLAZOS =>
  typeof v === "string" && Object.hasOwn(PLAZOS, v);
