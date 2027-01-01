import { OFICIOS, ZONAS } from "@/lib/data";
import type { Filtros } from "@/lib/buscar";

/** Formulario GET común: la búsqueda queda en la dirección y se puede compartir. */
export default function FormBusqueda({ filtros }: { filtros?: Filtros }) {
  return (
    <form action="/buscar" className="grid gap-3">
      <label className="grid gap-1 font-medium">
        ¿Qué necesitás?
        <input
          type="search"
          name="q"
          maxLength={120}
          defaultValue={filtros?.texto}
          placeholder="Pierde agua el termotanque"
          className="campo font-normal placeholder:text-gris"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1 font-medium">
          Oficio
          <select name="oficio" defaultValue={filtros?.oficio ?? ""} className="campo font-normal">
            <option value="">Todos</option>
            {Object.entries(OFICIOS).map(([id, nombre]) => (
              <option key={id} value={id}>
                {nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 font-medium">
          Zona
          <select name="zona" defaultValue={filtros?.zona ?? ""} className="campo font-normal">
            <option value="">Todas</option>
            {Object.entries(ZONAS).map(([id, nombre]) => (
              <option key={id} value={id}>
                {nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex min-h-11 items-center gap-2.5">
        <input
          type="checkbox"
          name="matricula"
          value="1"
          defaultChecked={filtros?.matricula}
          className="h-5 w-5 accent-plano"
        />
        Solo con matrícula
      </label>

      <button className="boton">Buscar</button>
    </form>
  );
}
