import { useCallback, useEffect, useState } from "react";
import type { Enemigo, NuevoEnemigo } from "../tipos";
import { enemigosApi } from "../Api/enemigosApi";

function mensajeDe(err: unknown, alternativa: string): string {
  return err instanceof Error ? err.message : alternativa;
}

function esAbort(err: unknown): boolean {
  return err instanceof DOMException && err.name === "AbortError";
}

export function useEnemigos() {
  const [enemigos, setEnemigos] = useState<Enemigo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorAccion, setErrorAccion] = useState<string | null>(null);

  const cargar = useCallback(async (signal?: AbortSignal) => {
    setCargando(true);
    setError(null);
    try {
      const datos = await enemigosApi.listar(signal);
      setEnemigos(Array.isArray(datos) ? datos : []);
      setCargando(false);
    } catch (err) {
      if (esAbort(err)) return;
      setEnemigos([]);
      setError(mensajeDe(err, "No se pudieron cargar los enemigos."));
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void cargar(controller.signal);
    return () => controller.abort();
  }, [cargar]);

  const recargar = useCallback(() => cargar(), [cargar]);

  const crear = useCallback(async (datos: NuevoEnemigo): Promise<boolean> => {
    try {
      const nuevo = await enemigosApi.crear(datos);
      setEnemigos(prev => [...prev, nuevo]);
      setErrorAccion(null);
      return true;
    } catch (err) {
      setErrorAccion(mensajeDe(err, "No se pudo crear el enemigo."));
      return false;
    }
  }, []);

  const actualizar = useCallback(async (id: Enemigo["id"], datos: NuevoEnemigo): Promise<boolean> => {
    try {
      const actualizado = await enemigosApi.actualizar(id, datos);
      setEnemigos(prev => prev.map(e => (e.id === actualizado.id ? actualizado : e)));
      setErrorAccion(null);
      return true;
    } catch (err) {
      setErrorAccion(mensajeDe(err, "No se pudo guardar el enemigo."));
      return false;
    }
  }, []);

  const borrar = useCallback(async (id: Enemigo["id"]): Promise<void> => {
    try {
      await enemigosApi.borrar(id);
      setEnemigos(prev => prev.filter(e => e.id !== id));
      setErrorAccion(null);
    } catch (err) {
      setErrorAccion(mensajeDe(err, "No se pudo borrar el enemigo."));
    }
  }, []);

  const cerrarErrorAccion = useCallback(() => setErrorAccion(null), []);

  return {
    enemigos, cargando, error, errorAccion,
    recargar, crear, actualizar, borrar, cerrarErrorAccion,
  };
}