import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { Enemigo, NuevoEnemigo } from "../tipos";
import React from "react";
import { EnemigoDetalle } from "../GestorMarioBros";

const TERRITORIOS = ["Llanura", "Mansion", "Tuberias", "Castillo"];
const DEBILIDADES = ["Salto", "Fuego", "Hielo", "Agua", "Luz"];

interface EnemigosFilaProps {
  enemigo: Enemigo;
  onEditar: (enemigo: Enemigo) => void;
  onBorrar: (id: number) => void;
}

export function EnemigosFila({ enemigo, onEditar, onBorrar }: EnemigosFilaProps) {
  const [seleccionada, setSeleccionada] = useState<Enemigo | null>(null);
  return (
    <td>
      <button onClick={() => onEditar(enemigo)}>Editar</button>
      <button onClick={() => onBorrar(enemigo.id)}>Borrar</button>
      <button onClick={() => setSeleccionada(enemigo)}>Ver detalle</button>
      {seleccionada && (
        <EnemigoDetalle enemigo={seleccionada} onCerrar={() => setSeleccionada(null)} />
      )}
    </td>
  );
}

interface EnemigosFormProps {
  inicial?: Partial<Enemigo>;
  modo: "crear" | "editar";
  onGuardar: (datos: NuevoEnemigo) => void;
  onCancelar: () => void;
}

type EnemigosFormValores = {
  nombre: string;
  ataque: string;
  vida: string;
  volador: boolean;
  territorio: string;
  debilidades:string[];
};

function EnemigoForm({ inicial, modo, onGuardar, onCancelar }: EnemigosFormProps) {
  const [valores, setValores] = useState<EnemigosFormValores>(() => ({
  ataque: inicial?.ataque?.toString() ?? "",
  nombre: inicial?.nombre ?? "",
  vida: inicial?.vida?.toString() ?? "",
  volador: inicial?.volador ?? false,
  territorio: inicial?.territorio ?? TERRITORIOS[0] ?? "",
  debilidades: inicial?.debilidades ?? [],
}));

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
    if (!valores.nombre.trim() || !valores.territorio.trim()) return;
    if (valores.ataque === "" || valores.vida === "") return;

    onGuardar({
      nombre: valores.nombre.trim(),
      ataque: Number.parseInt(valores.ataque, 10),
      vida: Number.parseInt(valores.vida, 10),
      volador: valores.volador,
      territorio: valores.territorio.trim(),
      debilidades: valores.debilidades,
    });
  }

  return (
    <form onSubmit={guardar}>
      <label htmlFor="f-nombre">Nombre</label>
      <input id="f-nombre" name="nombre" value={valores.nombre} onChange={handleChange} />

      <label htmlFor="f-ataque">Ataque</label>
      <input id="f-ataque" name="ataque" type="number" value={valores.ataque} onChange={handleChange} />

      <label htmlFor="f-vida">Vida</label>
      <input id="f-vida" name="vida" type="number" value={valores.vida} onChange={handleChange} />

      <label htmlFor="f-volador">Volador</label>
      <input id="f-volador" name="volador" type="checkbox" checked={valores.volador} onChange={e => setValores(v => ({ ...v, volador: e.target.checked }))} />

      <label htmlFor="f-territorio">Territorio</label>
      <select id="f-territorio" name="territorio" value={valores.territorio} onChange={handleChange}>
        {TERRITORIOS.map(t => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <div>
        <strong>Debilidades</strong>
        {DEBILIDADES.map(x => (
          <label key={x}>
            <input type="checkbox" name={x} checked={valores.debilidades.includes(x)} onChange={handleCheck} />
            {x}
          </label>
        ))}
      </div>
      <button type="submit">{modo === "crear" ? "Añadir" : "Guardar"}</button>
      <button type="button" onClick={onCancelar}>
        Cancelar
      </button>
    </form>
  );
}
interface EnemigosModalProps {
  abierto: boolean;
  inicial: Enemigo | null;
  onCerrar: () => void;
  onGuardar: (datos: NuevoEnemigo) => void;
}

export function EnemigoModal({ abierto, inicial, onCerrar, onGuardar }: EnemigosModalProps) {
  if (!abierto) return null;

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
        <h2>{inicial ? "Editar Enemigo" : "Nuevo Enemigo"}</h2>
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