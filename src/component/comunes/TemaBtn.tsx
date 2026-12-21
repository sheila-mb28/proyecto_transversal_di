import { useTemaStore } from "../../store/useTemaStore";
import { Moon, Sun } from 'lucide-react';
import "../../styles/comunes/TemaBtn.css"

function TemaBtn() {

    const tema = useTemaStore((s) => s.tema);
    const cambiarTema = useTemaStore((s) => s.cambiarTema);

    return (
        <button
            className={tema === "light" ? "btn-light" : "btn-dark"}
            onClick={() => cambiarTema()}
        >
            {tema === "light" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            {tema === "light" ? "Modo oscuro" : "Modo claro"}
        </button>
    );
}

export default TemaBtn;