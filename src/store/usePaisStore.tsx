import { create } from "zustand";
import type { Pais } from "../data/paises";
// Ponemos type para indicar que lo uso como molde no como valor

interface PaisState {
    pais: Pais | null;
    elegirPais: (nuevo: Pais | null) => void;
    noEncontrado: boolean;
    marcarNoEncontrado: (valor: boolean) => void;
}

export const usePaisStore = create<PaisState>((set) => ({
    pais: null,
    elegirPais: (nuevo) => set({ pais: nuevo }),
    noEncontrado: false,
    marcarNoEncontrado: (valor) => set({ noEncontrado: valor })
}));