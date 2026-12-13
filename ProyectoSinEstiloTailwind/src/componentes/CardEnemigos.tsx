import { EnemigoDetalle } from '../GestorMarioBros';
import type { Enemigo } from '../tipos';
import React, { useState } from 'react';

interface CardEnemigosProps {
    e: Enemigo;
    onEditar?: (p: Enemigo) => void;
    onEliminar?: (id: number) => void;
}

function CardEnemigos({ e, onEditar, onEliminar }: CardEnemigosProps) {
    const [seleccionada, setSeleccionada] = useState<Enemigo | null>(null);
    return (
        <div className="border rounded-lg p-4">
            <h3 className="font-semibold">{e.nombre}</h3>
            {e.ataque && <p className="text-sm text-gray-600">Ataque: {e.ataque}</p>}
            {e.vida && <p className="text-sm text-gray-600">Vida: {e.vida}</p>}
            {e.territorio && <p className="text-sm text-gray-600">Territorio: {e.territorio}</p>}
            {<p className="text-sm text-gray-600">Volador: {e.volador ? "Si" : "No"}</p>}
            {e.debilidades && e.debilidades.length > 0 && (
                <p className="text-sm text-gray-600">Debilidades: {e.debilidades.join(', ')}</p>
            )}

            {onEditar && (
                <button onClick={() => onEditar(e)} className="text-blue-600 text-sm">
                    Editar
                </button>
            )}
            {onEliminar && (
                <button onClick={() => onEliminar(e.id)} className="text-red-600 text-sm ml-3">
                    Eliminar
                </button>
            )}
            <button onClick={() => setSeleccionada(e)}>Ver detalle</button>
            {seleccionada && (
                    <EnemigoDetalle enemigo={seleccionada} onCerrar={() => setSeleccionada(null)} />
                  )}
        </div>
    );
}

export default CardEnemigos;
