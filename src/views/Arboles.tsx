import { useState, useEffect } from 'react';
import AppBtn from '../component/AppBtn.tsx';
import ArbolesCard from '../component/ArbolesCard.tsx';
import '../styles/Views.css';

interface Arbol {
  id: number;
  slug: string;
  nombreComun: string;
  nombreCientifico: string;
  familia: string;
  imagen: string;
  alturaCm: number | null;
}

const BUSQUEDAS_ARBOLES = ['quercus', 'pinus', 'acer', 'olea'];

function Arboles() {

  const [arboles, setArboles] = useState<Arbol[]>([]);
  const [cargando, setCargando] = useState(false);

  const cargarArboles = async () => {
    setCargando(true);

    try {
      const token = import.meta.env.VITE_TREFLE_TOKEN;

      const respuestas = await Promise.all(
        BUSQUEDAS_ARBOLES.map((termino) =>
          fetch(`https://trefle.io/api/v1/plants/search?token=${token}&q=${termino}`)
        )
      );

      if (respuestas.some((res) => !res.ok)) {
        throw new Error('Error al consultar la API');
      }

      const resultados = await Promise.all(respuestas.map((res) => res.json()));

      const lista: Arbol[] = resultados.flatMap((datos) =>
        datos.data.slice(0, 3).map((p: any) => ({
          id: p.id,
          slug: p.slug,
          nombreComun: p.common_name ?? p.scientific_name,
          nombreCientifico: p.scientific_name,
          familia: p.family,
          imagen: p.image_url,
          alturaCm: null,
        }))
      );

      const conAltura: Arbol[] = await Promise.all(
        lista.map(async (arbol) => {
          try {
            const res = await fetch(`https://trefle.io/api/v1/species/${arbol.slug}?token=${token}`);
            if (!res.ok) {
              return arbol;
            }
            const detalle = await res.json();
            return { ...arbol, alturaCm: detalle.data.specifications?.average_height?.cm ?? null };
          } catch {
            return arbol;
          }
        })
      );

      setArboles(conAltura);

    } catch (e) {
      console.log(`Error en el fetch: ${e}`);
      setArboles([]);
    }

    setCargando(false);
  };

  useEffect(() => {
    cargarArboles();
  }, []);

  return (
    <div>
      <h1 className="titulo-vista">Árboles</h1>

      {arboles.length === 0 && !cargando && (
        <AppBtn title="Cargar árboles" alPulsar={() => cargarArboles()} />
      )}

      {cargando && <p>Cargando datos del servidor…</p>}

      <div className="lista-tarjetas">
        {arboles.map((arbol) => (
          <ArbolesCard
            key={arbol.id}
            nombreComun={arbol.nombreComun}
            nombreCientifico={arbol.nombreCientifico}
            familia={arbol.familia}
            imagen={arbol.imagen}
            alturaCm={arbol.alturaCm}
          />
        ))}
      </div>
    </div>
  );
}

export default Arboles;
