import React, { useEffect, useState, type ReactNode } from 'react'
import type { Enemigo, NuevoEnemigo } from "./tipos.ts";
import Buscador from "./componentes/Buscador";
import { EnemigoModal, EnemigosFila } from './componentes/EnemigosForm.tsx';
import { colorDeTipo } from "./utils/colores";
import CardEnemigos from './componentes/CardEnemigos.tsx';

interface ModalProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  children: ReactNode;
}

export function Modal({ children, abierto, onCerrar, titulo }: ModalProps) {
  useEffect(() => {
    if (abierto) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const alPulsarEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", alPulsarEscape);
    return () => window.removeEventListener("keydown", alPulsarEscape);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} onClick={onCerrar} />
      <div role="dialog" aria-modal="true" aria-label={titulo} style={{ position: "relative", background: "white", padding: "1.5rem", borderRadius: "0.75rem", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)", width: "28rem", maxWidth: "90vw" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 600 }}>{titulo}</h2>
          <button type="button" onClick={onCerrar} aria-label="Cerrar" style={{ fontSize: "1.5rem", lineHeight: 1, cursor: "pointer" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

interface EnemigoDetalleProps {
  enemigo: Enemigo;
  onCerrar: () => void;
}

export function EnemigoDetalle({ enemigo, onCerrar }: EnemigoDetalleProps) {
  //JMM: Creamos el hijo con los datos en un TSX
  const ficha = (
    <div>
      <p>Nombre: {enemigo.nombre} - Ataque: {enemigo.ataque} - Territorio: {enemigo.territorio}</p>
      <p>Debilidades: {enemigo.debilidades.join(", ")}</p>
      <p>Volador: {enemigo.volador? "Si":"No"}</p>
      <p>Vida: {enemigo.vida}</p>
    </div>
  );

  return (
    <Modal
      abierto={true}
      titulo={`${enemigo.nombre}`}
      onCerrar={onCerrar}
      children={ficha}
    />
  );
}

interface Columna<Enemigo> {
  key: keyof Enemigo | string;
  titulo: string;
  render?: (item: Enemigo) => ReactNode;
}

interface TablaProps {
  datos: Enemigo[];
  columnas: Columna<Enemigo>[];
  keyExtractor: (item: Enemigo) => string | number;
  onBorrar: (id: number) => void;
  onEditar: (enemigo: Enemigo) => void;
}

function Tabla({ datos, columnas, keyExtractor, onBorrar, onEditar }: TablaProps) {
  if (datos.length === 0) {
    return <div className="text-center py-8 text-gray-500">No hay datos disponibles</div>;
  }

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100">
          {columnas.map(col => (
            <th key={String(col.key)}
              className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
              {col.titulo}
            </th>
          ))}
          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {datos.map(item => (
          <tr key={keyExtractor(item)} className="border-t hover:bg-gray-50 transition">
            {columnas.map(col => (
              <td key={String(col.key)} className="px-4 py-3 text-sm">
                {col.render ? col.render(item) : String(item[col.key as keyof Enemigo] ?? "")}
              </td>
            ))}
            <EnemigosFila enemigo={item} onBorrar={onBorrar} onEditar={onEditar} />
          </tr>
        ))}
      </tbody>
    </table>

  );
}

const COLUMNAS_ENEMIGOS: Columna<Enemigo>[] = [
  { key: "nombre", titulo: "Nombre" },
  { key: "ataque", titulo: "Ataque" },
  { key: "vida", titulo: "Vida" },
  {key: "volador", titulo:"Volador", render: e => e.volador? "Si": "No"},
  {
    key: "territorio", titulo: "Territorio", render: e => (
      <span
        style={{
          backgroundColor: colorDeTipo(e.territorio),
          color: "white",
          padding: "2px 8px",
          borderRadius: 8,
        }}
      > {e.territorio}</span>
    ),
  },
  { key: "debilidades", titulo: "Debilidades" },
];




export function GestorMarioBros() {
  const [enemigos, setEnemigos] = useState<Enemigo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editando, setEditando] = useState<Enemigo | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [vistaCard, setVistaCard] = useState(false);

  const enemigosFiltrados =
    busqueda.trim() === ""
      ? enemigos
      : enemigos.filter(
        e =>
          e.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
          e.territorio.toLowerCase().includes(busqueda.toLowerCase()),
      );

  // §15.2.1: carga inicial con fetch + AbortController
  useEffect(() => {
    const controller = new AbortController();

    async function cargar(): Promise<void> {
      setCargando(true);
      setError(null);
      try {
        const res = await fetch("http://localhost:3000/enemigos", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Error ${res.status}`);
        setEnemigos((await res.json()) as Enemigo[]);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setCargando(false);
      }
    }

    void cargar();
    return () => controller.abort();
  }, []);

  function abrirNueva(): void {
    setEditando(null);
    setModalAbierto(true);
  }
  async function borrar(id: number): Promise<void> {
    try {
      const res = await fetch(`http://localhost:3000/enemigos/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setEnemigos(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error("No se pudo borrar el enemigo:", err);
    }
  }
  function abrirEditar(enemigo: Enemigo): void {
    setEditando(enemigo);
    setModalAbierto(true);
  }

  async function guardar(datos: NuevoEnemigo): Promise<void> {
    try {
      if (editando) {
        const res = await fetch(`http://localhost:3000/enemigos/${editando.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        });
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const actualizado = (await res.json()) as Enemigo;
        setEnemigos(prev => prev.map(e => (e.id === actualizado.id ? actualizado : e)));
      } else {
        const res = await fetch("http://localhost:3000/enemigos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        });
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const nuevo = (await res.json()) as Enemigo;
        setEnemigos(prev => [...prev, nuevo]);
      }
      setModalAbierto(false);
      setEditando(null);
    } catch (err) {
      console.error("No se pudo guardar el enemigo:", err);
    }
  }


  if (cargando) return <p>Cargando…</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <Buscador placeholder={"Busqueda por nombre o territorio"} value={busqueda} onChange={e => setBusqueda(e)}></Buscador>
      {" "}
      <button onClick={() => setVistaCard(v => !v)}>
        {vistaCard ? "Ver como tabla" : "Ver como cards"}
      </button>

      {vistaCard ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {enemigosFiltrados.map(e => (
            <CardEnemigos
              key={e.id}
              e={e}
              onEditar={abrirEditar}
              onEliminar={borrar}
            />
          ))}
        </div>
      ) : (
        <Tabla
          datos={enemigosFiltrados}
          columnas={COLUMNAS_ENEMIGOS}
          keyExtractor={(e) => e.id}
          onBorrar={borrar}
          onEditar={abrirEditar}
        />
      )}
      <br />
      <button onClick={abrirNueva}>Nuevo Enemigo</button>
      <EnemigoModal
        abierto={modalAbierto}
        inicial={editando}
        onCerrar={() => setModalAbierto(false)}
        onGuardar={guardar}
      />
    </div>
  );
}