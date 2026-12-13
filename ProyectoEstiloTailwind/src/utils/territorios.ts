export const TERRITORIOS = [
  "Llanura",
  "Mansion",
  "Tuberias",
  "Castillo",
  "Subacuático",
  "Montaña",
  "Bosque",
  "Llanura nevada",
  "Playa",
];

interface EstiloTerritorio {
  clase: string; // clases de Tailwind (versión con diseño)
  fondo: string; // color de fondo (versión sin diseño)
  texto: string; // color del texto (versión sin diseño)
}

export const ESTILO_TERRITORIO: Record<string, EstiloTerritorio> = {
  Llanura: { clase: "bg-cyan-500 text-white", fondo: "#06b6d4", texto: "#ffffff" },
  Mansion: { clase: "bg-purple-600 text-white", fondo: "#9333ea", texto: "#ffffff" },
  Tuberias: { clase: "bg-green-600 text-white", fondo: "#16a34a", texto: "#ffffff" },
  Castillo: { clase: "bg-red-500 text-white", fondo: "#ef4444", texto: "#ffffff" },
  "Subacuático": { clase: "bg-teal-700 text-white", fondo: "#0f766e", texto: "#ffffff" },
  "Montaña": { clase: "bg-stone-500 text-white", fondo: "#78716c", texto: "#ffffff" },
  Bosque: { clase: "bg-emerald-800 text-white", fondo: "#065f46", texto: "#ffffff" },
  "Llanura nevada": { clase: "bg-sky-200 text-slate-900", fondo: "#bae6fd", texto: "#0f172a" },
  Playa: { clase: "bg-amber-300 text-slate-900", fondo: "#fcd34d", texto: "#0f172a" },
};

export const ESTILO_TERRITORIO_POR_DEFECTO: EstiloTerritorio = {
  clase: "bg-slate-400 text-white",
  fondo: "#94a3b8",
  texto: "#ffffff",
};