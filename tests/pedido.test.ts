import test from "node:test";
import assert from "node:assert/strict";
import { MAX_DETALLE, validarPedido, type Campo } from "../src/lib/pedido.ts";

const bueno = {
  para: "juan-perez",
  detalle: "Cambiar la canilla de la cocina, pierde de noche.",
  zona: "casco",
  plazo: "semana",
};

const errorEn = (campo: Campo, valor: unknown) => {
  const r = validarPedido({ ...bueno, [campo]: valor });
  return r.ok ? undefined : r.errores[campo];
};

test("a complete request returns a readable summary", () => {
  assert.deepEqual(validarPedido(bueno), {
    ok: true,
    resumen: { para: "Juan Pérez", detalle: bueno.detalle, zona: "Casco urbano", plazo: "En la semana" },
  });
});

test("a team can receive requests too", () => {
  assert.equal(validarPedido({ ...bueno, para: "bano-express" }).ok, true);
});

test("an empty request reports every field at once", () => {
  const r = validarPedido({ para: null, detalle: null, zona: null, plazo: null });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(Object.keys(r.errores).sort(), ["detalle", "para", "plazo", "zona"]);
});

test("values outside the lists are rejected", () => {
  assert.ok(errorEn("para", "nadie"));
  assert.ok(errorEn("zona", "constructor"));
  assert.ok(errorEn("plazo", "ayer"));
  assert.ok(errorEn("detalle", { length: 50 }));
});

test("the description has a minimum and a maximum", () => {
  assert.ok(errorEn("detalle", "   corto                       "));
  assert.ok(errorEn("detalle", "x".repeat(MAX_DETALLE + 1)));
  assert.equal(errorEn("detalle", "x".repeat(MAX_DETALLE)), undefined);
});

test("contact details are rejected, prices are not", () => {
  assert.ok(errorEn("detalle", "Llamame al 221 555-1234 a la tarde"));
  assert.ok(errorEn("detalle", "Escribime a alguien@example.com por favor"));
  assert.equal(errorEn("detalle", "Tengo hasta $12.500.000 para toda la reforma"), undefined);
});
