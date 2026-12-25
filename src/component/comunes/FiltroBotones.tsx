import '../../styles/comunes/FiltroBotones.css';

interface Opcion {
  valor: string;    // Lo que usa el código
  texto: string;    // Lo que lee la persona
}

interface Props {
  etiqueta: string;                      // Para los lectores de pantalla
  opciones: Opcion[];
  seleccionado: string;                  // Compara con opcion.valor para ponerle la clase activo
  alCambiar: (valor: string) => void;    // Avisa a la vista de qué botón se pulsó
}   

function FiltroBotones({ etiqueta, opciones, seleccionado, alCambiar }: Props) {

  return (
                                    // Esto es un grupo de botones relacionados
    <div className="filtro-botones" role="group" aria-label={etiqueta}>

      {/* Por cada elemento devuelve un botón */}
      {opciones.map((opcion) => (
        
        <button
          key={opcion.valor}
          className={opcion.valor === seleccionado ? 'filtro-btn activo' : 'filtro-btn'}
          aria-pressed={opcion.valor === seleccionado}
          onClick={() => alCambiar(opcion.valor)}
        >
          {opcion.texto}
        </button>
      ))}
    </div>

  );
}

export default FiltroBotones;