import { useState, type ChangeEvent, type ReactNode, type SubmitEvent } from "react";
import type { Enemigo, NuevoEnemigo } from "../tipos";
import React from "react";
import { EnemigoDetalle } from "../GestorMarioBros";
import { conEmoji } from "../utils/debilidades";
import ImagenEnemigo from "./ImagenEnemigo";
import { TERRITORIOS } from "../utils/territorios";


const DEBILIDADES = ["Salto", "Fuego", "Hielo", "Agua", "Luz"];

interface EnemigosFilaProps {
  enemigo: Enemigo;
  onEditar: (enemigo: Enemigo) => void;
  onBorrar: (id: number) => void;
  conEstilo?: boolean;
}

export function EnemigosFila({ enemigo, onEditar, onBorrar, conEstilo = false }: EnemigosFilaProps) {
  const [seleccionada, setSeleccionada] = useState<Enemigo | null>(null);

  const claseBase = conEstilo
    ? "rounded-md px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    : "";
  const claseEditar = conEstilo
    ? `${claseBase} bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600`
    : "";
  const claseBorrar = conEstilo
    ? `${claseBase} bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600`
    : "";
  const claseDetalle = conEstilo
    ? `${claseBase} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-blue-600`
    : "";
  const claseCelda = conEstilo ? "px-4 py-3 text-sm" : "";

  return (
    <td className={claseCelda}>
      <div className={conEstilo ? "flex flex-wrap gap-2" : ""}>
        <button type="button" className={claseEditar}
          style={conEstilo ? undefined : { marginRight: 8 }}
          onClick={() => onEditar(enemigo)}>
          Editar
        </button>
        <button type="button" className={claseBorrar}
          style={conEstilo ? undefined : { marginRight: 8 }}
          onClick={() => onBorrar(enemigo.id)}>
          Borrar
        </button>
        <button type="button" className={claseDetalle}
          style={conEstilo ? undefined : { marginRight: 8 }}
          onClick={() => setSeleccionada(enemigo)}>
          Ver detalle
        </button>
      </div>
      {seleccionada && (
        <EnemigoDetalle enemigo={seleccionada} onCerrar={() => setSeleccionada(null)} conEstilo={conEstilo} />
      )}
    </td>
  );
}
type EnemigosFormValores = {
  nombre: string;
  ataque: string;
  vida: string;
  volador: boolean;
  territorio: string;
  debilidades: string[];
  imagen: string;
};

interface CampoProps {
  id: string;
  etiqueta: string;
  children: ReactNode;
  conEstilo: boolean;
}

function Campo({ id, etiqueta, children, conEstilo }: CampoProps) {
  return (
    <div className={conEstilo ? "flex flex-col gap-1" : ""}>
      <label htmlFor={id} className={conEstilo ? "text-sm font-medium text-slate-700" : ""}>
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

interface EnemigosFormProps {
  inicial?: Partial<Enemigo>;
  modo: "crear" | "editar";
  onGuardar: (datos: NuevoEnemigo) => void;
  onCancelar: () => void;
  conEstilo?: boolean;
}

function EnemigoForm({ inicial, modo, onGuardar, onCancelar, conEstilo = false }: EnemigosFormProps) {
  const [valores, setValores] = useState<EnemigosFormValores>(() => ({
    ataque: inicial?.ataque?.toString() ?? "",
    nombre: inicial?.nombre ?? "",
    vida: inicial?.vida?.toString() ?? "",
    volador: inicial?.volador ?? false,
    territorio: inicial?.territorio ?? TERRITORIOS[0] ?? "",
    debilidades: inicial?.debilidades ?? [],
    imagen: inicial?.imagen ?? "",
  }));
  const [error, setError] = useState<string | null>(null);

  // Devuelve las clases solo si el estilo está activo
  const c = (clases: string) => (conEstilo ? clases : "");
  const claseCampo = c(
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
  );
  const claseBotonPrimario = c(
    "rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
  );
  const claseBotonSecundario = c(
    "rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
  );

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValores(v => ({ ...v, [name]: value }));
  }

  function handleCheck(e: ChangeEvent<HTMLInputElement>) {
    const { name, checked } = e.target;
    setValores(v => ({
      ...v,
      debilidades: checked ? [...v.debilidades, name] : v.debilidades.filter(x => x !== name),
    }));
  }

  function guardar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valores.nombre.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }
    if (valores.ataque === "" || valores.vida === "") {
      setError("El ataque y la vida son obligatorios.");
      return;
    }
    setError(null);
    onGuardar({
      nombre: valores.nombre.trim(),
      ataque: Number.parseInt(valores.ataque, 10),
      vida: Number.parseInt(valores.vida, 10),
      volador: valores.volador,
      territorio: valores.territorio.trim(),
      debilidades: valores.debilidades,
      imagen: valores.imagen.trim(),
      
    });
  }

  return (
    <form
      onSubmit={guardar}
      noValidate
      className={c("flex flex-col gap-4")}
    >
      {error && (
        <p role="alert" className={c("rounded-md bg-red-50 px-3 py-2 text-sm text-red-700")}>
          {error}
        </p>
      )}

      <div className={c("grid gap-4 sm:grid-cols-2")}>
                <div className={c("sm:col-span-2")}>
          <Campo id="f-imagen" etiqueta="Imagen (URL)" conEstilo={conEstilo}>
            <input
              id="f-imagen"
              name="imagen"
              type="url"
              placeholder="https://..."
              value={valores.imagen}
              onChange={handleChange}
              className={claseCampo}
            />
          </Campo>
          {valores.imagen && (
            <div className={c("mt-2")}>
              <ImagenEnemigo src={valores.imagen} nombre={valores.nombre || "Vista previa"} tamano="card" conEstilo={conEstilo} />
            </div>
          )}
        </div>
        <Campo id="f-nombre" etiqueta="Nombre" conEstilo={conEstilo}>
          <input id="f-nombre" name="nombre" value={valores.nombre} onChange={handleChange} className={claseCampo} />
        </Campo>

        <Campo id="f-territorio" etiqueta="Territorio" conEstilo={conEstilo}>
          <select id="f-territorio" name="territorio" value={valores.territorio} onChange={handleChange} className={claseCampo}>
            {TERRITORIOS.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Campo>

        <Campo id="f-ataque" etiqueta="Ataque" conEstilo={conEstilo}>
          <input id="f-ataque" name="ataque" type="number" min={0} value={valores.ataque} onChange={handleChange} className={claseCampo} />
        </Campo>

        <Campo id="f-vida" etiqueta="Vida" conEstilo={conEstilo}>
          <input id="f-vida" name="vida" type="number" min={0} value={valores.vida} onChange={handleChange} className={claseCampo} />
        </Campo>
      </div>

      <div className={c("flex items-center gap-2")}>
        <input
          id="f-volador"
          name="volador"
          type="checkbox"
          checked={valores.volador}
          onChange={e => setValores(v => ({ ...v, volador: e.target.checked }))}
          className={c("h-4 w-4 accent-blue-600")}
        />
        <label htmlFor="f-volador" className={c("text-sm font-medium text-slate-700")}>
          🪽 Volador
        </label>
      </div>

      <fieldset className={c("flex flex-col gap-2")}>
        <legend className={c("text-sm font-medium text-slate-700")}>Debilidades</legend>
        <div className={c("flex flex-wrap gap-2")}>
          {DEBILIDADES.map(x => (
            <label
              key={x}
              className={c(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
              )}
            >
              <input
                type="checkbox"
                name={x}
                checked={valores.debilidades.includes(x)}
                onChange={handleCheck}
                className={c("h-4 w-4 accent-blue-600")}
              />
              {conEmoji(x)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={c("mt-2 flex justify-end gap-2")}>
        <button type="button" onClick={onCancelar} className={claseBotonSecundario}>
          Cancelar
        </button>
        <button type="submit" className={claseBotonPrimario}>
          {modo === "crear" ? "Añadir" : "Guardar"}
        </button>
      </div>
    </form>
  );
}

interface EnemigosModalProps {
  abierto: boolean;
  inicial: Enemigo | null;
  onCerrar: () => void;
  onGuardar: (datos: NuevoEnemigo) => void;
  conEstilo?: boolean;
}

export function EnemigoModal({ abierto, inicial, onCerrar, onGuardar, conEstilo = false }: EnemigosModalProps) {
  if (!abierto) return null;

  const titulo = inicial ? "Editar Enemigo" : "Nuevo Enemigo";

  if (conEstilo) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div onClick={onCerrar} className="absolute inset-0 bg-slate-900/50" />
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-enemigo"
          className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        >
          <h2 id="titulo-enemigo" className="mb-4 text-xl font-semibold text-slate-900">
            {titulo}
          </h2>
          <EnemigoForm
            inicial={inicial ?? undefined}
            modo={inicial ? "editar" : "crear"}
            onGuardar={onGuardar}
            onCancelar={onCerrar}
            conEstilo
          />
        </section>
      </div>
    );
  }

  return (
    <div style={{ position: "fixed", inset: 0 }}>
      <div
        onClick={onCerrar}
        style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      />
      <section
        style={{
          position: "relative",
          margin: "10% auto",
          maxWidth: 420,
          background: "white",
          borderRadius: 12,
          padding: 24,
        }}
      >
        <h2>{titulo}</h2>
        <EnemigoForm
          inicial={inicial ?? undefined}
          modo={inicial ? "editar" : "crear"}
          onGuardar={onGuardar}
          onCancelar={onCerrar}
        />
      </section>
    </div>
  );
}