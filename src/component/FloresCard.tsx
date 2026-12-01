import '../styles/FloresCard.css';

interface Props {
  nombreComun: string;
  nombreCientifico: string;
  familia: string;
  imagen: string;
}

function FloresCard({nombreComun, nombreCientifico, familia, imagen}: Props) {
  return (
    <div className="flores-card">
      <img className="flores-imagen" src={imagen} alt={nombreComun} />
      <h3>{nombreComun}</h3>
      <p className="flores-cientifico">{nombreCientifico}</p>
      <p>{familia}</p>
    </div>
  );
}

export default FloresCard;