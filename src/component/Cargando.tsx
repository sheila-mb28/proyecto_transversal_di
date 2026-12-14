import { LoaderCircle } from 'lucide-react';
import '../styles/Cargando.css';

interface Props {
  texto: string;
}

function Cargando({ texto }: Props) {
  return (
    <p className="cargando">
      <LoaderCircle className="cargando-icono" size={20} aria-hidden="true" />
      {texto}
    </p>
  );
}

export default Cargando;