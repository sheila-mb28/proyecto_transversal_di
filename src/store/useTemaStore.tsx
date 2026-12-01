import { create } from "zustand";

type Tema = "dark" | "light";

interface TemaState {
    tema: Tema;
    cambiarTema: () => void;
}

export const useTemaStore = create<TemaState>((set) => ({
    tema: "light",
    cambiarTema: () => set((old) => ({
        tema: old.tema === "light" ? "dark" : "light"
    }))
}));

/*
(set) => ... es una función que Zustand te da con una herramienta dentro, 
set, que es el rotulador. Solo con él puedes cambiar lo que hay escrito en la pizarra.

Los paréntesis extra ({ ... }) son porque la función devuelve un objeto directamente. 
Sin ellos, JavaScript creería que las llaves son el cuerpo de la función. Es lo mismo 
que en el ejemplo de Mira.

"Si el tema anterior era claro, ahora oscuro; si no, ahora claro."
*/