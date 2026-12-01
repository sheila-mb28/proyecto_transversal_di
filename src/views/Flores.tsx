import { useState, useEffect } from 'react';
import FloresCard from '../component/FloresCard.tsx';
import AppBtn from '../component/AppBtn.tsx';
import '../styles/Views.css';


interface Flor {
  id: number;
  nombreComun: string;
  nombreCientifico: string;
  familia: string;
  imagen: string;
}

function Flores() {

  const [flores, setFlores] = useState<Flor[]>([]);
  const [cargando, setCargando] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  const BUSQUEDAS_INICIALES = ['rosa', 'daisy', 'sunflower', 'tulipa', 'orchid'];

  const floresFiltradas = flores.filter((flor) =>
    flor.nombreComun.toLowerCase().includes(busqueda.toLowerCase())
  );


  const cargarFlores = async () => {

    setCargando(true);

    try {
      const token = import.meta.env.VITE_TREFLE_TOKEN;

      const respuestas = await Promise.all(
        BUSQUEDAS_INICIALES.map((termino) =>
          fetch(`https://trefle.io/api/v1/plants/search?token=${token}&q=${termino}`)
        )
      );

      if (respuestas.some((res) => !res.ok)) {
        throw new Error('Error al consultar la API');
      }

      const resultados = await Promise.all(respuestas.map((res) => res.json()));

      const lista: Flor[] = resultados.flatMap((datos) =>
        datos.data.slice(0, 4).map((p: any) => ({
          id: p.id,
          nombreComun: p.common_name ?? p.scientific_name,
          nombreCientifico: p.scientific_name,
          familia: p.family,
          imagen: p.image_url,
        }))
      );

      setFlores(lista);

    } catch (e) {
      console.log(`Error en el fetch: ${e}`);
      setFlores([]);
    }

    setCargando(false);
  };

  useEffect(() => {
    cargarFlores();
  }, []);

  return (
    <div>
      <h1 className="titulo-vista">Flores</h1>
      {flores.length === 0 && !cargando && (
        <AppBtn title="Cargar flores" alPulsar={() => cargarFlores()}/>
      )}
            

      {cargando && <p>Cargando datos del servidor…</p>}

      {flores.length !== 0 &&(<input
        className="buscador"
        type="text"
        placeholder="Buscar por nombre"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />)}

      <div className="lista-tarjetas">
        {floresFiltradas.map((flor) => (
          <FloresCard
            key={flor.id}
            nombreComun={flor.nombreComun}
            nombreCientifico={flor.nombreCientifico}
            familia={flor.familia}
            imagen={flor.imagen}
          />
        ))}
      </div>
    </div>
  );
}

export default Flores;