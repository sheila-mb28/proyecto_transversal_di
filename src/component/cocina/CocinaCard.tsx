import '../../styles/cocina/CocinaCard.css';

interface Props {
  nombre: string;
  imagen: string;
}

function CocinaCard({nombre, imagen}: Props) {
  return (
    <div className="cocina-card">
      <img className="cocina-imagen" src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
    </div>
  );
}

export default CocinaCard;
