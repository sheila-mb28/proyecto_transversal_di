import { useState, useEffect } from 'react';
import FiestasCard from '../component/fiestas/FiestasCard.tsx';
import { usePaisStore } from '../store/usePaisStore';
import { nombreEs } from '../data/paises';
import Cargando from '../component/comunes/Cargando.tsx';
import Aviso from '../component/comunes/Aviso.tsx';
import FiltroBotones from '../component/comunes/FiltroBotones.tsx';
import '../styles/Views.css';

interface Fiesta {
  id: string;
  nombre: string;
  fecha: string;
  pasada: boolean;
}

type FiltroFiesta = 'todas' | 'proximas' | 'pasadas';

function Fiestas() {
  const pais = usePaisStore((state) => state.pais);

  const [fiestas, setFiestas] = useState<Fiesta[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [filtro, setFiltro] = useState<FiltroFiesta>('todas');

  useEffect(() => {

    if (pais === null) {
      return;
    }

    const cargarFiestas = async () => {
      setCargando(true);
      setError(false);
      setFiestas([]);

      // Date crea la fecha de hoy y el get coge solo el año. Asi siempre pedimos los festivos del año actual
      const anio = new Date().getFullYear();
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);             // Pongo la hora en media noche

      try {
        const respuesta = await fetch(
          `https://nagerholidays.com/api/v4/Holidays/${pais.codigo}/${anio}`
        );

        if (!respuesta.ok) {
          throw new Error(`Nager respondió con el código ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        const lista: Fiesta[] = datos.map((fiesta: any) => ({
          id: fiesta.date + fiesta.name,
          nombre: fiesta.name,
          fecha: new Date(fiesta.date + 'T00:00:00').toLocaleDateString('es-ES', {    // Cambio la fecha a formato español
            day: 'numeric',
            month: 'long',
          }),
          pasada: new Date(fiesta.date + 'T00:00:00') < hoy,                          // Crea la fecha de la fiesta y la compara con hoy
        }));

        const proximas = lista.filter((fiesta) => !fiesta.pasada);
        const pasadas = lista.filter((fiesta) => fiesta.pasada);
        setFiestas([...proximas, ...pasadas]);                                        // Uno las dos listas, con las próximas primero
      } catch (e) {
        console.log(`Error en el fetch: ${e}`);
        setError(true);
      }

      setCargando(false);
    };

    cargarFiestas();
  }, [pais]);

  const fiestasVisibles = fiestas.filter((fiesta) => {
    if (filtro === 'proximas') return !fiesta.pasada;
    if (filtro === 'pasadas') return fiesta.pasada;
    return true;
  });

  const filtroSinResultados = !cargando && !error && fiestas.length > 0 && fiestasVisibles.length === 0;

  const textoFiltroVacio = filtro === 'proximas'
    ? 'No quedan fiestas próximas este año'
    : 'Todavía no ha pasado ninguna fiesta este año';

  if (pais === null) {    // Si no hay país no pintamos nada, solo se ve el buscador
    return null;
  }

  return (
    <div>
      <h1 className="titulo-vista">Fiestas de {nombreEs(pais.codigo)}</h1>

      <FiltroBotones
        etiqueta="Filtrar fiestas"
        opciones={[
          { valor: 'todas', texto: 'Todas' },
          { valor: 'proximas', texto: 'Próximas' },
          { valor: 'pasadas', texto: 'Pasadas' },
        ]}
        seleccionado={filtro}
        alCambiar={(valor) => setFiltro(valor as FiltroFiesta)}
      />

      {cargando && <Cargando texto="Cargando fiestas…" />}

      {error && <Aviso tipo="error" texto="Estamos teniendo problemas técnicos. Inténtalo de nuevo en unos minutos." />}
      
      {!cargando && !error && fiestas.length === 0 && (
        <Aviso tipo="vacio" texto="No tenemos fiestas registradas para este país" />
      )}

      {filtroSinResultados && (
        <div>
          <Aviso tipo="vacio" texto={textoFiltroVacio} />
          <button className="filtro-btn" onClick={() => setFiltro('todas')}>
            Ver todas las fiestas
          </button>
        </div>
      )}

      <div className="lista-tarjetas">
        {fiestasVisibles.map((fiesta) => (
          <FiestasCard key={fiesta.id} nombre={fiesta.nombre} fecha={fiesta.fecha} pasada={fiesta.pasada} />
        ))}
      </div>
    </div>
  );
}

export default Fiestas;
