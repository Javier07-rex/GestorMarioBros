import type { Enemigo, NuevoEnemigo } from "../tipos";

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:3000";
const RECURSO = `${API_URL}/enemigos`;
const JSON_HEADERS = { "Content-Type": "application/json" };

async function peticion<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new Error(`No se puede conectar con la API (${API_URL}). Comprueba que json-server está en marcha.`);
  }
  if (!res.ok) throw new Error(`La API respondió con error ${res.status}.`);
  const texto = await res.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}

export const enemigosApi = {
  listar: (signal?: AbortSignal) => peticion<Enemigo[]>(RECURSO, { signal }),

  crear: (datos: NuevoEnemigo) =>
    peticion<Enemigo>(RECURSO, { method: "POST", headers: JSON_HEADERS, body: JSON.stringify(datos) }),

  actualizar: (id: Enemigo["id"], datos: NuevoEnemigo) =>
    peticion<Enemigo>(`${RECURSO}/${id}`, { method: "PUT", headers: JSON_HEADERS, body: JSON.stringify(datos) }),

  borrar: (id: Enemigo["id"]) =>
    peticion<void>(`${RECURSO}/${id}`, { method: "DELETE" }),
};