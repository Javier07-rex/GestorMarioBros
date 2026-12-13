import { useState } from "react";
import React from "react";

type Tamano = "miniatura" | "card" | "grande";

interface ImagenEnemigoProps {
  src?: string;
  nombre: string;
  tamano?: Tamano;
  conEstilo?: boolean;
}

const CLASES: Record<Tamano, string> = {
  miniatura: "h-14 w-14 shrink-0 rounded-md object-contain",
  card: "h-40 w-full rounded-lg object-contain",
  grande: "mb-4 h-56 w-full rounded-lg object-contain",
};

const ESTILOS: Record<Tamano, React.CSSProperties> = {
  miniatura: { width: 56, height: 56, minWidth: 56, objectFit: "cover", borderRadius: 6 },
  card: { width: "100%", height: 160, objectFit: "cover" },
  grande: { width: "100%", height: 224, objectFit: "cover", marginBottom: 16 },
};
export default function ImagenEnemigo({ src, nombre, tamano = "miniatura", conEstilo = false }: ImagenEnemigoProps) {
  // Guardamos la URL que falló: si cambia el src, vuelve a intentarlo
  const [urlFallida, setUrlFallida] = useState<string | null>(null);

  const clase = conEstilo ? CLASES[tamano] : "";
  const estilo = conEstilo ? undefined : ESTILOS[tamano];

  if (!src || urlFallida === src) {
    return (
      <div
        className={conEstilo ? `${CLASES[tamano]} flex items-center justify-center bg-slate-100 text-xs text-slate-400` : ""}
        style={conEstilo ? undefined : { ...ESTILOS[tamano], display: "flex", alignItems: "center", justifyContent: "center", background: "#f1f5f9", color: "#94a3b8", fontSize: 12 }}
      >
        Sin imagen
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Imagen de ${nombre}`}
      className={clase}
      style={estilo}
      onError={() => setUrlFallida(src)}
    />
  );
}