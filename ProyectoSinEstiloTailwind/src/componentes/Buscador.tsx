import React from "react";
interface BuscadorProps {
    placeholder?: string;
    value: string;
    onChange: (v: string) => void;
}

function Buscador({ placeholder, value, onChange }: BuscadorProps) {
    return (
        <span className="inline-flex items-center gap-2">
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                className="border p-2 rounded"
            />
            {value && (
                <button onClick={() => onChange("")} title="Limpiar"
                    className="text-gray-500 hover:text-gray-800">
                    ✕
                </button>
            )}
        </span>
    );
}

export default Buscador;
