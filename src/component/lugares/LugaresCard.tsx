import '../../styles/lugares/LugaresCard.css';

interface Props {
  nombre: string;
  imagen: string | null;
}

function LugaresCard({nombre, imagen}: Props) {
  return (
    <div className="lugares-card">
      {imagen && <img className="lugares-imagen" src={imagen} alt={nombre} />}
      <h3>{nombre}</h3>
    </div>
  );
}

export default LugaresCard;
