import { EnemigoDetalle } from '../GestorMarioBros';
import type { Enemigo } from '../tipos';
import React, { useState } from 'react';
import { conEmoji, textoVolador } from '../utils/debilidades';
import ImagenEnemigo from './ImagenEnemigo';

interface CardEnemigosProps {
    e: Enemigo;
    onEditar?: (p: Enemigo) => void;
    onEliminar?: (id: number) => void;
    conEstilo?: boolean;
}

function CardEnemigos({ e, onEditar, onEliminar, conEstilo = false }: CardEnemigosProps) {
    const [seleccionada, setSeleccionada] = useState<Enemigo | null>(null);

    const estilos = conEstilo
        ? {
            card: "rounded-xl border border-slate-200 bg-white p-4 shadow-sm",
            titulo: "text-xl font-bold text-slate-900",
            texto: "text-sm text-slate-500",
            acciones: "mt-3 flex flex-wrap items-center gap-2",
            editar: "rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
            eliminar: "rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600",
            detalle: "rounded-md border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
        }
        : {
            card: "",
            titulo: "",
            texto: "",
            acciones: "",
            editar: "",
            eliminar: "",
            detalle: "",
        };

    return (
        <div className={estilos.card}>
            <ImagenEnemigo src={e.imagen} nombre={e.nombre} tamano="card" conEstilo={conEstilo} />
            <h3
                className={estilos.titulo}
                style={conEstilo ? undefined : { fontSize: "1rem", fontWeight: "bold", margin: "0 0 0.25rem 0" }}>
                {e.nombre}
            </h3>
            {e.ataque && <p className={estilos.texto}>Ataque: {e.ataque}</p>}
            {e.vida && <p className={estilos.texto}>Vida: {e.vida}</p>}
            {e.territorio && <p className={estilos.texto}>Territorio: {e.territorio}</p>}
            <p className={estilos.texto}>Volador: {textoVolador(e.volador)}</p>
            {e.debilidades && e.debilidades.length > 0 && (
                <p className={estilos.texto}>Debilidades: {e.debilidades.map(conEmoji).join(', ')}</p>
            )}

            <div className={estilos.acciones}>
                {onEditar && (
                    <button type="button" onClick={() => onEditar(e)} className={estilos.editar}>
                        Editar
                    </button>
                )}
                {onEliminar && (
                    <button type="button" onClick={() => onEliminar(e.id)} className={estilos.eliminar}>
                        Eliminar
                    </button>
                )}
                <button type="button" onClick={() => setSeleccionada(e)} className={estilos.detalle}>
                    Ver detalle
                </button>
            </div>

            {seleccionada && (
                <EnemigoDetalle enemigo={seleccionada} onCerrar={() => setSeleccionada(null)} conEstilo={conEstilo} />
            )}
        </div>
    );
}

export default CardEnemigos;