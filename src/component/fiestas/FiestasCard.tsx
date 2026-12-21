import '../../styles/fiestas/FiestasCard.css';

interface Props {
  nombre: string;
  fecha: string;
  pasada: boolean;
}

function FiestasCard({nombre, fecha, pasada}: Props) {
  return (
    <div className={`fiestas-card ${pasada ? 'pasada' : 'proxima'}`}>
      <p className="fiestas-fecha">{fecha}</p>
      <h3>{nombre}</h3>
      <p className="fiestas-estado">{pasada ? 'Ya ha pasado' : 'Próxima'}</p>
    </div>
  );
}

export default FiestasCard;
