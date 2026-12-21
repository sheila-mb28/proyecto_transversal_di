import { TriangleAlert, Info } from 'lucide-react';
import '../../styles/comunes/Aviso.css';

interface Props {
  tipo: 'error' | 'vacio';
  texto: string;
}

function Aviso({ tipo, texto }: Props) {
  return (
    <p className="aviso">
      {tipo === 'error' ? <TriangleAlert size={20} aria-hidden="true" /> : <Info size={20} aria-hidden="true" />}
      {texto}
    </p>
  );
}

export default Aviso;