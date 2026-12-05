import { useState, useEffect } from 'react';
import CocinaCard from '../component/CocinaCard.tsx';
import { usePaisStore } from '../store/usePaisStore';
import { nombreEs } from '../data/paises';
import '../styles/Views.css';

interface Plato {
  id: string;
  nombre: string;
  imagen: string;
}

function Cocina() {

  const pais = usePaisStore((state) => state.pais);

  const [platos, setPlatos] = useState<Plato[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pais === null) {
      return;
    }

    const cargarPlatos = async () => {
      setCargando(true);
      setError(false);
      setPlatos([]);

      try {
        const respuesta = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(pais.ingles)}`   // Aqui el encode es sobre todo por si el pais tiene espacios
        );

        if (!respuesta.ok) {
          throw new Error(`TheMealDB respondió con el código ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        const lista: Plato[] = (datos.meals ?? [])    // Lo guarda en meals y decimos que si es null que nos de una lista vacia para que no de error, asi sale luego con el tercer mensaje de lista vacia
          .slice(0, 12)                               // No podemos filtrar en la URL así que lo tenemos que hacer aqui, nos quedamos solo con los primeros 12
          .map((plato: any) => ({
            id: plato.idMeal,
            nombre: plato.strMeal,
            imagen: plato.strMealThumb + '/medium',   // Es un truco de la pagina, es para que nos la de en tamaño pequeño
          }));

        setPlatos(lista);
      } catch (e) {
        console.log(`Error en el fetch: ${e}`);
        setError(true);
      }

      setCargando(false);
    };

    cargarPlatos();
  }, [pais]);

  if (pais === null) {
    return <p>Elige un país para empezar</p>;
  }

  return (
    <div>
      <h1 className="titulo-vista">Cocina de {nombreEs(pais.codigo)}</h1>

      {cargando && <p>Cargando platos… Esto puede tardar unos segundos</p>}
      {error && <p>Estamos teniendo problemas técnicos. Inténtalo de nuevo en unos minutos.</p>}
      {!cargando && !error && platos.length === 0 && (
        <p>No tenemos platos registrados para este país</p>
      )}

      <div className="lista-tarjetas">
        {platos.map((plato) => (
          <CocinaCard key={plato.id} nombre={plato.nombre} imagen={plato.imagen} />
        ))}
      </div>
    </div>
  );
}

export default Cocina;
