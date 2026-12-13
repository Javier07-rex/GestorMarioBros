// tipos.ts

export interface Enemigo {
  readonly id: number;
  readonly nombre: string;
  readonly ataque: number;
  readonly vida: number;
  readonly volador: boolean;
  readonly territorio: string;
  readonly debilidades:string[];
  readonly imagen: string;
}
export type NuevoEnemigo = Omit<Enemigo, "id">;

export interface Nivel {
  readonly id: string;
  readonly nombre: string;
  readonly duracion_segundos: number;
  readonly enemigos: readonly string[];  // array de ids de Enemigo
}

export interface Mundo {
  readonly id: string;
  readonly nombre: string;
  readonly dificultad: number;
  readonly niveles: readonly Nivel[];    // array de niveles anidados
}