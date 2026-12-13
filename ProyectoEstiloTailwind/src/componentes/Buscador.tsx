import React from "react";

interface BuscadorProps {
    placeholder?: string;
    value: string;
    onChange: (v: string) => void;
    conEstilo?: boolean;
}

function Buscador({ placeholder, value, onChange, conEstilo = false }: BuscadorProps) {
    const estilos = conEstilo
        ? {
            contenedor: "inline-flex items-center gap-2",
            input: "w-80 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
            limpiar: "text-slate-500 hover:text-slate-800 transition-colors",
        }
        : {
            contenedor: "",
            input: "",
            limpiar: "",
        };

    return (
        <span className={estilos.contenedor}>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                className={estilos.input}
                style={conEstilo ? undefined : { width: "20rem" }}
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    title="Limpiar"
                    className={estilos.limpiar}
                >
                    ✕
                </button>
            )}
        </span>
    );
}

export default Buscador;