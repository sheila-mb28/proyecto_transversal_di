import '../styles/ComestiblesCard.css';

interface Props {
  nombreComun: string;
  nombreCientifico: string;
  imagen: string;
  comestible: boolean | null;
}

function ComestiblesCard({nombreComun, nombreCientifico, imagen, comestible}: Props) {
  const clase =
    comestible === true ? 'comestible' : comestible === false ? 'no-comestible' : 'sin-datos';

  const estado =
    comestible === true ? '✔ Comestible' : comestible === false ? '✖ No comestible' : '? Sin datos';

  return (
    <div className={`comestibles-card ${clase}`}>
      <img className="comestibles-imagen" src={imagen} alt={nombreComun} />
      <p className="comestibles-estado">{estado}</p>
      <h3>{nombreComun}</h3>
      <p className="comestibles-cientifico">{nombreCientifico}</p>
    </div>
  );
}

export default ComestiblesCard;
