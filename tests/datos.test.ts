import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { equipos, getProfesional, miembrosDe, trabajos } from "../src/lib/data.ts";
import { leerGuardados } from "../src/lib/guardados.ts";

test("every job points to a professional of the same trade and to an existing photo", () => {
  for (const t of trabajos) {
    assert.equal(getProfesional(t.profId)?.oficio, t.oficio, t.id);
    assert.ok(existsSync("public" + t.foto.src), t.foto.src);
    assert.ok(t.foto.credito, t.id);
  }
});

test("every team member exists", () => {
  for (const e of equipos) assert.equal(miembrosDe(e).length, e.miembros.length, e.id);
});

test("damaged saved data becomes an empty list", () => {
  assert.deepEqual(leerGuardados('["a",1,"b"]'), ["a", "b"]);
  for (const malo of [null, "{roto", "{}", "7"]) assert.deepEqual(leerGuardados(malo), []);
});
