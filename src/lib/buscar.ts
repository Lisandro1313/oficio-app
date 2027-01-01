import { OFICIOS, ZONAS, profesionales, esOficio, esZona } from "./data.ts";
import type { Oficio, Profesional, Zona } from "./data.ts";

export type Filtros = {
  texto: string;
  oficio: Oficio | null;
  zona: Zona | null;
  matricula: boolean;
};

/** Saca tildes y mayúsculas: "Calefón" y "calefon" tienen que dar lo mismo. */
export const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

// Comienzos de palabra que delatan un oficio.
// El orden importa: gana el primero. "Pérdida de gas" es gas y no plomería;
// "pintar el baño" es pintura.
const CLAVES: [Oficio, string[]][] = [
  ["gas", ["gas", "gasista", "calefon", "calefac", "estufa", "monoxido"]],
  ["pintura", ["pint", "latex", "impermeab"]],
  ["electricidad", ["electric", "cable", "recable", "luz", "luces", "enchuf", "tablero", "termica", "ventilador"]],
  ["plomeria", ["plom", "agua", "perdida", "canilla", "destap", "termotanque", "cano", "bano", "inodoro", "cloaca"]],
  ["albanileria", ["alban", "parrilla", "pared", "muro", "contrapiso", "revoque", "ceramic", "humedad", "ampliac"]],
];

const palabras = (texto: string) => normalizar(texto).split(/[^a-z0-9]+/).filter(Boolean);

// Las claves cortas piden la palabra entera: "gastar" no es "gas".
const coincide = (palabra: string, clave: string) =>
  clave.length > 3 ? palabra.startsWith(clave) : palabra === clave;

export function detectarOficio(texto: string): Oficio | null {
  const lista = palabras(texto);
  const encontrado = CLAVES.find(([, claves]) =>
    claves.some((clave) => lista.some((palabra) => coincide(palabra, clave))),
  );
  return encontrado?.[0] ?? null;
}

export function detectarZona(texto: string): Zona | null {
  const limpio = normalizar(texto);
  const ids = Object.keys(ZONAS) as Zona[];
  return ids.find((id) => limpio.includes(normalizar(ZONAS[id]))) ?? null;
}

/** Lee los filtros de la dirección. Un valor que no existe se ignora. */
export function leerFiltros(params: Record<string, string | string[] | undefined>): Filtros {
  const texto = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  return {
    texto,
    oficio: esOficio(params.oficio) ? params.oficio : null,
    zona: esZona(params.zona) ? params.zona : null,
    matricula: params.matricula === "1",
  };
}

/** Lo elegido en los filtros manda; lo que falta se intenta leer del texto. */
export function completar(filtros: Filtros): Filtros {
  return {
    ...filtros,
    oficio: filtros.oficio ?? detectarOficio(filtros.texto),
    zona: filtros.zona ?? detectarZona(filtros.texto),
  };
}

/** Espera filtros que ya pasaron por completar(). */
export function buscar({ texto, oficio, zona, matricula }: Filtros): Profesional[] {
  // Si del texto no salió un oficio ni una zona, se busca en la ficha.
  const entendido = detectarOficio(texto) !== null || detectarZona(texto) !== null;
  const terminos = entendido ? [] : palabras(texto).filter((p) => p.length > 3);

  return profesionales
    .filter((p) => !oficio || p.oficio === oficio)
    .filter((p) => !zona || p.zona === zona)
    .filter((p) => !matricula || p.matricula)
    .filter((p) => {
      if (terminos.length === 0) return true;
      const ficha = normalizar([p.nombre, OFICIOS[p.oficio], p.bio, ...p.especialidades].join(" "));
      return terminos.some((t) => ficha.includes(t));
    })
    .sort((a, b) => b.puntaje - a.puntaje);
}

/** Cuántos profesionales hay en cada zona, para el plano. */
export function contarPorZona(lista: Profesional[]): Record<Zona, number> {
  const ids = Object.keys(ZONAS) as Zona[];
  return Object.fromEntries(
    ids.map((id) => [id, lista.filter((p) => p.zona === id).length]),
  ) as Record<Zona, number>;
}

/** Arma la dirección de una búsqueda, sin los filtros vacíos. */
export function direccion(filtros: Partial<Filtros>): string {
  const params = new URLSearchParams();
  if (filtros.texto) params.set("q", filtros.texto);
  if (filtros.oficio) params.set("oficio", filtros.oficio);
  if (filtros.zona) params.set("zona", filtros.zona);
  if (filtros.matricula) params.set("matricula", "1");
  const query = params.toString();
  return query ? `/buscar?${query}` : "/buscar";
}
