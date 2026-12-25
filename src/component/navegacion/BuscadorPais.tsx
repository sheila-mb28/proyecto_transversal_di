import { useState } from 'react';
import { PAISES, nombreEs, limpiar } from '../../data/paises';
import { usePaisStore } from '../../store/usePaisStore';
import { Search } from 'lucide-react';
import '../../styles/Views.css';
import '../../styles/navegacion/BuscadorPais.css';

function BuscadorPais() {
  const [texto, setTexto] = useState('');
  const noEncontrado = usePaisStore((state) => state.noEncontrado);
  const marcarNoEncontrado = usePaisStore((state) => state.marcarNoEncontrado);
  const pais = usePaisStore((state) => state.pais);
  const elegirPais = usePaisStore((state) => state.elegirPais);

  const buscar = () => {

    if (texto.trim() === '') return;

    const encontrado = PAISES.find(
      (p) => limpiar(nombreEs(p.codigo)) === limpiar(texto.trim())
    );

    if (encontrado) {
      elegirPais({ ...encontrado });       // Crea una copia del pais, aunque tenga los mismos datos es un objeto nuevo y react lo detecta como cambio y repite la operacion
      marcarNoEncontrado(false);              // Quita el aviso de error
      setTexto('');                        // Solo lo vacía si lo ha puesto bien, asi ve el error
    } else {
      elegirPais(null);                   // Con esto consigo que se quiten los datos del pais anterior y que se centre el buscador
      marcarNoEncontrado(true);
    }
    
  };

  return (
   <div className={pais === null ? 'buscador-pais buscador-pais-inicio' : 'buscador-pais'}>     {/** Si no hay pais lo manda al centro**/}
    {pais === null && <h2 className="buscador-pais-titulo">Elige un país para empezar</h2>}     {/** Si no hay pais añade un titulo**/}
    <div className="buscador-pais-fila">
      <input
        className="buscador"
        type="text"
        list="lista-paises"                                // Lo conecto con la lista de sugerencias
        placeholder="Escribe un país"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && buscar()}  // Cada vez que se pulsa una tecla, e.key dice cuál fue. Si es Intro, se ejecuta buscar().
      />
      <datalist id="lista-paises">
        {texto !== '' && PAISES
          .filter((p) => limpiar(nombreEs(p.codigo)).startsWith(limpiar(texto.trim())))   // Saca paises que empiezan por lo que escriben
          .map((p) => (                                                                   // Los que pasan el filtro los sugiere
            <option key={p.codigo} value={nombreEs(p.codigo)} />
          ))}
      </datalist>
      <button 
        className="buscador-pais-btn" 
        onClick={buscar} 
        disabled={texto.trim() === ''}><Search size={18} aria-hidden="true" 
        />
        Buscar
        </button>    
    </div>
    {noEncontrado && <p className="buscador-pais-error">Ese país no está en nuestra lista. Prueba con otro.</p>}
  </div>
);
}

export default BuscadorPais;
