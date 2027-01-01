/** Lo guardado en el navegador se puede editar a mano: si no sirve, lista vacía. */
export function leerGuardados(texto: string | null): string[] {
  try {
    const valor: unknown = JSON.parse(texto ?? "[]");
    return Array.isArray(valor) ? valor.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
