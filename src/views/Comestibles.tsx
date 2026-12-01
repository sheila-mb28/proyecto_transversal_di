import { useState, useEffect } from 'react';
import AppBtn from '../component/AppBtn.tsx';
import ComestiblesCard from '../component/ComestiblesCard.tsx';
import '../styles/Views.css';

interface Planta {
  id: number;
  slug: string;
  nombreComun: string;
  nombreCientifico: string;
  imagen: string;
  comestible: boolean | null;
}

const BUSQUEDAS_COMESTIBLES = ['tomato', 'strawberry', 'lettuce', 'oleander', 'foxglove'];

function Comestibles() {

  const [plantas, setPlantas] = useState<Planta[]>([]);
  const [cargando, setCargando] = useState(false);

  const cargarPlantas = async () => {
    setCargando(true);

    try {
      const token = import.meta.env.VITE_TREFLE_TOKEN;

      const respuestas = await Promise.all(
        BUSQUEDAS_COMESTIBLES.map((termino) =>
          fetch(`https://trefle.io/api/v1/plants/search?token=${token}&q=${termino}`)
        )
      );

      if (respuestas.some((res) => !res.ok)) {
        throw new Error('Error al consultar la API');
      }

      const resultados = await Promise.all(respuestas.map((res) => res.json()));

      const lista: Planta[] = resultados.flatMap((datos) =>
        datos.data.slice(0, 2).map((p: any) => ({
          id: p.id,
          slug: p.slug,
          nombreComun: p.common_name ?? p.scientific_name,
          nombreCientifico: p.scientific_name,
          imagen: p.image_url,
          comestible: null,
        }))
      );

      const conDatos: Planta[] = await Promise.all(
        lista.map(async (planta) => {
          try {
            const res = await fetch(`https://trefle.io/api/v1/species/${planta.slug}?token=${token}`);
            if (!res.ok) {
              return planta;
            }
            const detalle = await res.json();
            return { ...planta, comestible: detalle.data.edible ?? null };
          } catch {
            return planta;
          }
        })
      );

      setPlantas(conDatos);

    } catch (e) {
      console.log(`Error en el fetch: ${e}`);
      setPlantas([]);
    }

    setCargando(false);
  };

  useEffect(() => {
    cargarPlantas();
  }, []);

  return (
    <div>
      <h1 className="titulo-vista">Comestibles</h1>

      {plantas.length === 0 && !cargando && (
        <AppBtn title="Cargar comestibles" alPulsar={() => cargarPlantas()} />
      )}

      {cargando && <p>Cargando datos del servidor…</p>}

      <div className="lista-tarjetas">
        {plantas.map((planta) => (
          <ComestiblesCard
            key={planta.id}
            nombreComun={planta.nombreComun}
            nombreCientifico={planta.nombreCientifico}
            imagen={planta.imagen}
            comestible={planta.comestible}
          />
        ))}
      </div>
    </div>
  );
}

export default Comestibles;
