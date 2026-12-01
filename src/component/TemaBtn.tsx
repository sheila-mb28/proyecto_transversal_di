import { useTemaStore } from "../store/useTemaStore";
import "../styles/TemaBtn.css"

function TemaBtn() {

    const tema = useTemaStore((s) => s.tema);
    const cambiarTema = useTemaStore((s) => s.cambiarTema);

    return (
        <button
            className={tema === "light" ? "btn-light" : "btn-dark"}
            onClick={() => cambiarTema()}
        >
            {tema === "light" ? "Modo oscuro" : "Modo claro"}
        </button>
    );
}

export default TemaBtn;