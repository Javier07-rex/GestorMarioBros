import { createContext, useContext, useState, type ReactNode } from "react";
import React from "react";

interface EstiloCtx {
  tailwind: boolean;
  alternar: () => void;
}

const EstiloContext = createContext<EstiloCtx>({
  tailwind: true,
  alternar: () => {},
});

export function EstiloProvider({ children }: { children: ReactNode }) {
  const [tailwind, setTailwind] = useState(true);

  return (
    <EstiloContext.Provider
      value={{ tailwind, alternar: () => setTailwind(t => !t) }}
    >
      {children}
    </EstiloContext.Provider>
  );
}

export function useEstilo() {
  return useContext(EstiloContext);
}