import '../styles/ArbolesCard.css';

interface Props {
  nombreComun: string;
  nombreCientifico: string;
  familia: string;
  imagen: string;
  alturaCm: number | null;
}

const ALTURA_MUY_ALTO_CM = 1500;

function ArbolesCard({nombreComun, nombreCientifico, familia, imagen, alturaCm}: Props) {
  return (
    <div className="arboles-card">
      <img className="arboles-imagen" src={imagen} alt={nombreComun} />
      <div>
        {alturaCm !== null && alturaCm >= ALTURA_MUY_ALTO_CM && (
          <span className="etiqueta-alto-valor">Muy alto</span>
        )}
      </div>
      <h3>{nombreComun}</h3>
      <p className="arboles-cientifico">{nombreCientifico}</p>
      <p>{familia}</p>
      <p>{alturaCm !== null ? `Altura media: ${Math.round(alturaCm / 100)} m` : 'Altura sin datos'}</p>
    </div>
  );
}

export default ArbolesCard;
