export const EMOJI_DEBILIDAD: Record<string, string> = {
  Salto: "👟",
  Fuego: "🔥",
  Hielo: "❄️",
  Agua: "💧",
  Luz: "✨",
};

// Devuelve el emoji seguido del nombre, por ejemplo "🔥 Fuego"
export function conEmoji(debilidad: string): string {
  return `${EMOJI_DEBILIDAD[debilidad] ?? "❔"} ${debilidad}`;
}
// Texto de la columna Volador: alas si vuela, "No" si no
export function textoVolador(volador: boolean): string {
  return volador ? "🪽 Si" : "No";
}