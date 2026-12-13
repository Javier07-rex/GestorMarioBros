export const COLORES_TIPO: Record<string, string> = {
  Castillo: "#d9534f",
  Llanura: "#5bd5de",
  Tuberias: "#14aa00",
  Mansion: "#6f42c1",
};

export function colorDeTipo(tipo: string): string {
  return COLORES_TIPO[tipo] ?? "#6c757d";
}