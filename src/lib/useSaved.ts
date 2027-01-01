"use client";

import { useSyncExternalStore } from "react";
import { leerGuardados } from "./guardados.ts";

const KEY = "oficio_saved";
const listeners = new Set<() => void>();

// Avisa a la misma pestaña; "storage" avisa a las demás.
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function leerTexto() {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]"; // navegador con el almacenamiento bloqueado
  }
}

function toggle(id: string) {
  const ids = leerGuardados(leerTexto());
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
  try {
    localStorage.setItem(KEY, JSON.stringify(nuevos));
  } catch {
    return;
  }
  listeners.forEach((avisar) => avisar());
}

export function useSaved() {
  // null mientras se arma en el servidor: ahí no hay localStorage
  const texto = useSyncExternalStore<string | null>(subscribe, leerTexto, () => null);
  return { ids: leerGuardados(texto), cargando: texto === null, toggle };
}
