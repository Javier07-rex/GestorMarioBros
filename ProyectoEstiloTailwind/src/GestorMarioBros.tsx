import { useEffect, useState, type ReactNode } from 'react'
import type { Enemigo, NuevoEnemigo } from "./tipos.ts";
import Buscador from "./componentes/Buscador";
import { EnemigoModal, EnemigosFila } from './componentes/EnemigosForm.tsx';
import CardEnemigos from './componentes/CardEnemigos.tsx';
import { conEmoji, textoVolador } from "./utils/debilidades";
import ImagenEnemigo from "./componentes/ImagenEnemigo";
import { ESTILO_TERRITORIO, ESTILO_TERRITORIO_POR_DEFECTO } from "./utils/territorios";
import { useEnemigos } from "./hooks/useEnemigos";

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
  const {
    enemigos, cargando, error, errorAccion,
    recargar, crear, actualizar, borrar, cerrarErrorAccion,
  } = useEnemigos();

  const [editando, setEditando] = useState<Enemigo | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [vistaCard, setVistaCard] = useState<boolean>(
    () => localStorage.getItem("vistaCard") === "true"
  );
  const conTailwind = true;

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

  function abrirNueva(): void {
    setEditando(null);
    setModalAbierto(true);
  }

  function abrirEditar(enemigo: Enemigo): void {
    setEditando(enemigo);
    setModalAbierto(true);
  }

  function cerrarModal(): void {
    setModalAbierto(false);
    setEditando(null);
  }

  async function guardar(datos: NuevoEnemigo): Promise<void> {
    const ok = editando ? await actualizar(editando.id, datos) : await crear(datos);
    if (ok) cerrarModal();
  }

  const claseBoton =
    "rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <h1 className="mb-6 w-full text-center text-3xl font-bold text-slate-900">
        Gestor Mario Bros
      </h1>

      {error && (
        <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button type="button" onClick={recargar}
            className="rounded-md bg-red-600 px-3 py-1 font-medium text-white hover:bg-red-700">
            Reintentar
          </button>
        </div>
      )}

      {errorAccion && (
        <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{errorAccion}</span>
          <button type="button" onClick={cerrarErrorAccion}
            className="rounded-md px-3 py-1 font-medium text-red-700 hover:bg-red-100">
            Cerrar
          </button>
        </div>
      )}

      {cargando && (
        <p role="status" aria-live="polite" className="mb-4 text-sm text-slate-500">
          Cargando enemigos…
        </p>
      )}

      <section aria-label="Acciones" className="mb-4 flex flex-wrap items-center gap-3">
        <Buscador
          placeholder={"Busqueda por nombre o territorio"}
          value={busqueda}
          onChange={setBusqueda}
          conEstilo={conTailwind}
        />
        <button type="button" onClick={() => setVistaCard(v => !v)} className={claseBoton}>
          {vistaCard ? "Ver como tabla" : "Ver como cards"}
        </button>
      </section>

      {vistaCard ? (
        enemigosFiltrados.length === 0 ? (
          <p className="py-8 text-center text-slate-500">No hay enemigos que mostrar.</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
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
        )
      ) : (
        <Tabla
          datos={enemigosFiltrados}
          columnas={COLUMNAS_ENEMIGOS}
          keyExtractor={e => e.id}
          onBorrar={borrar}
          onEditar={abrirEditar}
          conEstilo={conTailwind}
        />
      )}

      <div className="mt-6">
        <button type="button" onClick={abrirNueva} className={claseBoton}>
          Nuevo Enemigo
        </button>
      </div>

      <EnemigoModal
        abierto={modalAbierto}
        inicial={editando}
        onCerrar={cerrarModal}
        onGuardar={guardar}
        conEstilo={conTailwind}
      />
    </div>
  );
}