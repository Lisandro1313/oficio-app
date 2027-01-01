import test from "node:test";
import assert from "node:assert/strict";
import { buscar, completar, contarPorZona, detectarOficio, detectarZona, direccion, leerFiltros } from "../src/lib/buscar.ts";
import { profesionales } from "../src/lib/data.ts";

const vacios = leerFiltros({});

test("the trade is detected from everyday wording", () => {
  assert.equal(detectarOficio("Pierde agua el termotanque"), "plomeria");
  assert.equal(detectarOficio("Instalar un CALEFÓN"), "gas");
  assert.equal(detectarOficio("pérdida de gas"), "gas");
  assert.equal(detectarOficio("pintar el baño"), "pintura");
  assert.equal(detectarOficio("recablear la casa"), "electricidad");
  assert.equal(detectarOficio("una parrilla en el fondo"), "albanileria");
});

test("keywords only match the start of a word", () => {
  assert.equal(detectarOficio("mover un placard"), null);
  assert.equal(detectarOficio("quiero gastar poco"), null);
  assert.equal(detectarOficio("el americano"), null, '"cano" (caño) is inside "americano"');
});

test("the area is detected with or without accents", () => {
  assert.equal(detectarZona("urgente en los hornos"), "los-hornos");
  assert.equal(detectarZona("en Ensenada"), null);
});

test("an explicit filter wins over the text", () => {
  const filtros = { ...vacios, texto: "calefón en Tolosa", oficio: "pintura" as const };
  assert.equal(completar(filtros).oficio, "pintura");
  assert.equal(completar(filtros).zona, "tolosa");
});

test("the area in the text can be lifted to count the other areas", () => {
  const filtros = completar({ ...vacios, texto: "caño roto en Gonnet" });
  assert.deepEqual(buscar(filtros).map((p) => p.zona), ["gonnet"]);
  assert.equal(buscar({ ...filtros, zona: null }).length, 2);
});

test("filters combine", () => {
  const r = buscar({ ...vacios, oficio: "electricidad", matricula: true });
  assert.deepEqual(r.map((p) => p.id), ["carlos-gomez"]);
});

test("without filters everyone appears, best score first", () => {
  const r = buscar(vacios);
  assert.equal(r.length, profesionales.length);
  assert.ok(r.every((p, i) => i === 0 || r[i - 1].puntaje >= p.puntaje));
});

test("a name is searched in the card", () => {
  assert.deepEqual(buscar({ ...vacios, texto: "nestor" }).map((p) => p.id), ["nestor-ibarra"]);
  assert.deepEqual(buscar({ ...vacios, texto: "astronauta" }), []);
});

test("unknown or repeated URL values are ignored", () => {
  const f = leerFiltros({ oficio: "toString", zona: ["casco", "altos"], matricula: "si", q: "x".repeat(500) });
  assert.equal(f.oficio, null);
  assert.equal(f.zona, null);
  assert.equal(f.matricula, false);
  assert.equal(f.texto.length, 120);
});

test("filters survive the round trip through the URL", () => {
  const filtros = { texto: "caño roto & más", oficio: "plomeria", zona: "casco", matricula: true } as const;
  const params = new URL(direccion(filtros), "http://localhost").searchParams;
  assert.deepEqual(leerFiltros(Object.fromEntries(params)), filtros);
});

test("the map counts every professional once", () => {
  const total = Object.values(contarPorZona(profesionales)).reduce((a, b) => a + b, 0);
  assert.equal(total, profesionales.length);
});
