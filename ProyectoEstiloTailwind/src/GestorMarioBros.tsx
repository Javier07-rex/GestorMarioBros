import React, { useEffect, useState, type ReactNode } from 'react'
import type { Enemigo, NuevoEnemigo } from "./tipos.ts";
import Buscador from "./componentes/Buscador";
import { EnemigoModal, EnemigosFila } from './componentes/EnemigosForm.tsx';
import CardEnemigos from './componentes/CardEnemigos.tsx';
import { conEmoji, textoVolador } from "./utils/debilidades";
import ImagenEnemigo from "./componentes/ImagenEnemigo";
import { ESTILO_TERRITORIO, ESTILO_TERRITORIO_POR_DEFECTO } from "./utils/territorios";
interface ModalProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  children: ReactNode;
  conEstilo?: boolean;
}

export function Modal({ children, abierto, onCerrar, titulo, conEstilo = false }: ModalProps) {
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

  if (conEstilo) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-slate-900/50" onClick={onCerrar} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={titulo}
          className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">{titulo}</h2>
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="rounded-md px-2 text-2xl leading-none text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              ×
            </button>
          </div>
          {children}
        </div>
      </div>
    );
  }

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
  conEstilo?: boolean;
}

export function EnemigoDetalle({ enemigo, onCerrar, conEstilo = false }: EnemigoDetalleProps) {
  const filas: [string, string][] = [
    ["Nombre", enemigo.nombre],
    ["Ataque", String(enemigo.ataque)],
    ["Vida", String(enemigo.vida)],
    ["Territorio", enemigo.territorio],
    ["Debilidades", enemigo.debilidades.map(conEmoji).join(", ")],
    ["Volador", textoVolador(enemigo.volador)],
  ];

  const ficha = conEstilo ? (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
      {filas.map(([etiqueta, valor]) => (
        <div key={etiqueta} className="contents">
          <dt className="font-semibold text-slate-500">{etiqueta}</dt>
          <dd className="text-slate-900">{valor}</dd>
        </div>
      ))}
    </dl>
  ) : (
    <div>
      <p>Nombre: {enemigo.nombre} - Ataque: {enemigo.ataque} - Territorio: {enemigo.territorio}</p>
      <p>Debilidades: {enemigo.debilidades.map(conEmoji).join(", ")}</p>
      <p>Volador: {textoVolador(enemigo.volador)}</p>
      <p>Vida: {enemigo.vida}</p>
    </div>
  );

  return (
    <Modal
      abierto={true}
      titulo={`${enemigo.nombre}`}
      onCerrar={onCerrar}
      conEstilo={conEstilo}
      children={
        <>
          <ImagenEnemigo src={enemigo.imagen} nombre={enemigo.nombre} tamano="grande" conEstilo={conEstilo} />
          {ficha}
        </>
      }
    />
  );
}

interface Columna<Enemigo> {
  key: keyof Enemigo | string;
  titulo: string;
  render?: (item: Enemigo, conEstilo: boolean) => ReactNode;
}

interface TablaProps {
  datos: Enemigo[];
  columnas: Columna<Enemigo>[];
  keyExtractor: (item: Enemigo) => string | number;
  onBorrar: (id: number) => void;
  onEditar: (enemigo: Enemigo) => void;
  conEstilo?: boolean;
}

function Tabla({ datos, columnas, keyExtractor, onBorrar, onEditar, conEstilo = false }: TablaProps) {
  // Devuelve las clases solo si el estilo está activo; si no, cadena vacía
  const est = (clases: string) => (conEstilo ? clases : "");
  const celdaCabecera = est("px-4 py-3 text-left text-sm font-semibold text-slate-700");

  if (datos.length === 0) {
    return <div className={est("text-center py-8 text-slate-500")}>No hay datos disponibles</div>;
  }

  return (
    <div className={est("overflow-x-auto rounded-lg bg-white shadow-sm")}>
      <table
        className={est("w-full border-collapse")}
        cellPadding={conEstilo ? undefined : 8}
        style={conEstilo ? undefined : { textAlign: "left" }}
      >
        <thead>
          <tr className={est("bg-slate-200")}>
            {columnas.map(col => (
              <th key={String(col.key)} scope="col" className={celdaCabecera}>
                {col.titulo}
              </th>
            ))}
            <th scope="col" className={celdaCabecera}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map(item => (
            <tr key={keyExtractor(item)}
              className={est("border-t border-slate-200 even:bg-blue-50 transition-colors")}>
              {columnas.map(col => (
                <td key={String(col.key)} className={est("px-4 py-3 text-sm")}>
                  {col.render ? col.render(item, conEstilo) : String(item[col.key as keyof Enemigo] ?? "")}
                </td>
              ))}
              <EnemigosFila enemigo={item} onBorrar={onBorrar} onEditar={onEditar} conEstilo={conEstilo} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const COLUMNAS_ENEMIGOS: Columna<Enemigo>[] = [
  { key: "nombre", titulo: "Nombre" },
  { key: "ataque", titulo: "Ataque" },
  { key: "vida", titulo: "Vida" },
  { key: "volador", titulo: "Volador", render: e => textoVolador(e.volador) },
  {
    key: "territorio", titulo: "Territorio", render: (e, conEstilo) => {
      const est = ESTILO_TERRITORIO[e.territorio] ?? ESTILO_TERRITORIO_POR_DEFECTO;
      return (
        <span
          className={conEstilo ? `inline-block rounded-full px-2.5 py-0.5 text-sm font-medium ${est.clase}` : ""}
          style={conEstilo ? undefined : { backgroundColor: est.fondo, color: est.texto, padding: "2px 8px", borderRadius: 8 }}
        >
          {e.territorio}
        </span>
      );
    },
  },
  { key: "debilidades", titulo: "Debilidades", render: e => e.debilidades.map(conEmoji).join(", ") },
  { key: "imagen", titulo: "Imagen", render: (e, conEstilo) => <ImagenEnemigo src={e.imagen} nombre={e.nombre} tamano="miniatura" conEstilo={conEstilo} /> },
];




export function GestorMarioBros() {
  const [enemigos, setEnemigos] = useState<Enemigo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editando, setEditando] = useState<Enemigo | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [vistaCard, setVistaCard] = useState<boolean>(
    () => localStorage.getItem("vistaCard") === "true"
  );
  const conTailwind = true;
  useEffect(() => {
    localStorage.setItem("conTailwind", String(conTailwind));
  }, [conTailwind]);
  useEffect(() => {
    localStorage.setItem("vistaCard", String(vistaCard));
  }, [vistaCard]);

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

  const claseBoton = conTailwind
    ? "rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    : "";

  return (
    <div className={conTailwind ? "mx-auto max-w-5xl px-4 py-6" : ""}>
      <h1
        className={conTailwind ? "w-full text-center text-3xl font-bold text-slate-900 mb-6" : ""}
        style={conTailwind ? undefined : { width: "100%", textAlign: "center", fontSize: "2rem", fontWeight: "bold", margin: "1rem 0" }}
      >
        Gestor Mario Bros
      </h1>
      <section aria-label="Acciones" className="flex flex-wrap items-center gap-3 mb-4">
        <Buscador
          placeholder={"Busqueda por nombre o territorio"}
          value={busqueda}
          onChange={setBusqueda}
          conEstilo={conTailwind}
        />
        <button type="button" onClick={() => setVistaCard(v => !v)} className={claseBoton}>
          {vistaCard ? "Ver como tabla" : "Ver como cards"}
        </button>
        <button type="button" onClick={abrirNueva} className={claseBoton}>
          Nuevo Enemigo
        </button>
      </section>
      {vistaCard ? (
        <div className={conTailwind ? "grid grid-cols-1 md:grid-cols-3 gap-4 mt-4" : ""}>
          {enemigosFiltrados.map(e => (
            <CardEnemigos
              key={e.id}
              e={e}
              onEditar={abrirEditar}
              onEliminar={borrar}
              conEstilo={conTailwind}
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
          conEstilo={conTailwind}
        />
      )}

      <br />

      <EnemigoModal
        abierto={modalAbierto}
        inicial={editando}
        onCerrar={() => setModalAbierto(false)}
        onGuardar={guardar}
        conEstilo={conTailwind}
      />
    </div>
  );

}