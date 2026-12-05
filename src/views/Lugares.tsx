import { useState, useEffect } from 'react';
import LugaresCard from '../component/LugaresCard.tsx';
import { usePaisStore } from '../store/usePaisStore';
import { nombreEs } from '../data/paises';
import '../styles/Views.css';

interface Lugar {
  id: string;
  nombre: string;
  imagen: string | null;
}

const cacheLugares: Record<string, Lugar[]> = {};

function Lugares() {

  // Leo el tablón
  const pais = usePaisStore((state) => state.pais);

  // Lista de sitios
  const [lugares, setLugares] = useState<Lugar[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);

  
  useEffect(() => {

    // Prevenimos, si no hay pais sale directamente
    if (pais === null) {
      return;
    }

    const guardado = cacheLugares[pais.codigo];
    if (guardado) {
      setError(false);
      setLugares(guardado);
      return;
    }

    const cargarLugares = async () => {
      setCargando(true);
      setError(false);
      // Vaciamos la lista para que cuando carguen los nuevos no se vean los anteriores
      setLugares([]);

      const consulta = `
        SELECT ?item ?itemLabel ?links (SAMPLE(?img) AS ?foto) WHERE {
          ?pais wdt:P297 "${pais.codigo}".
          { ?item wdt:P1435 wd:Q9259 } UNION { ?item wdt:P757 ?whc }
          ?item wdt:P17 ?pais;
                wikibase:sitelinks ?links.
          OPTIONAL { ?item wdt:P18 ?img. }
          SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
        }
        GROUP BY ?item ?itemLabel ?links
        ORDER BY DESC(?links)
        LIMIT 12
      `;

      try {
        // encodeURIComponent convierte la consulta en algo que se puede escribir en una dirección web (cambia espacios y símbolos por códigos)
        const respuesta = await fetch(
          `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(consulta)}`
        );

        if (!respuesta.ok) {
          throw new Error(`Wikidata respondió con el código ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        // La respuesta de wikidata tiene los resultados escondidos en results.bindings
        const lista: Lugar[] = datos.results.bindings
          .map((fila: any) => ({
            id: fila.item.value,
            nombre: fila.itemLabel.value,
            imagen: fila.foto                     
              ? fila.foto.value.replace('http://', 'https://') + '?width=400'   // Le decimos que cambie el tamaño y lo de http es algo de cifrado
              : null,
          }))
          .filter((lugar: Lugar) => !/^Q\d+$/.test(lugar.nombre));   // Miramos si el nombre tiene el patron que ponemos delante que es que empiece con Q y le sigan uno o mas numeros
                                                                     // Es un filter asi que decimos que nos quedamos con los que no empiecen con eso. Test pregunta si lo de dentro sigue el patron de fuera

        setLugares(lista);
        cacheLugares[pais.codigo] = lista;
        
      } catch (e) {
        console.log(`Error en el fetch: ${e}`);
        setError(true);
      }

      setCargando(false);
    };

    // Aqui es donde llamamos a la API para que haga su función
    cargarLugares();
  }, [pais]);
  // Aqui le decimos que lo ejecute cada vez que cambie el pais


  if (pais === null) {
    return <p>Elige un país para empezar</p>;
  }

  return (
    <div>
      <h1 className="titulo-vista">Lugares de {nombreEs(pais.codigo)}</h1>

      {cargando && <p>Cargando lugares… Esto puede tardar varios segundos</p>}
      {error && <p>Estamos teniendo problemas técnicos. Inténtalo de nuevo en unos minutos.</p>}
      {!cargando && !error && lugares.length === 0 && (
        <p>No tenemos lugares registrados para este país</p>
      )}

      <div className="lista-tarjetas">
        {lugares.map((lugar) => (
          <LugaresCard key={lugar.id} nombre={lugar.nombre} imagen={lugar.imagen} />
        ))}
      </div>
    </div>
  );
}

export default Lugares;
