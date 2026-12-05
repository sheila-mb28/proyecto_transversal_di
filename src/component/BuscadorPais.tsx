import { useState } from 'react';
import { PAISES, nombreEs, limpiar } from '../data/paises';
import { usePaisStore } from '../store/usePaisStore';
import '../styles/Views.css';
import '../styles/BuscadorPais.css';

function BuscadorPais() {
  const [texto, setTexto] = useState('');
  const [noEncontrado, setNoEncontrado] = useState(false);
  const elegirPais = usePaisStore((state) => state.elegirPais);

  const buscar = () => {
    const encontrado = PAISES.find(
      (p) => limpiar(nombreEs(p.codigo)) === limpiar(texto.trim())
    );

    if (encontrado) {
      elegirPais(encontrado);
      setNoEncontrado(false);
    } else {
      elegirPais(null);
      setNoEncontrado(true);
    }
  };

  return (
  <div className="buscador-pais">
    <div className="buscador-pais-fila">
      <input
        className="buscador"
        type="text"
        placeholder="Escribe un país"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button className="buscador-pais-btn" onClick={buscar}>Buscar</button>
    </div>
    {noEncontrado && <p className="buscador-pais-error">Ese país no está en nuestra lista. Prueba con otro.</p>}
  </div>
);
}

export default BuscadorPais;
