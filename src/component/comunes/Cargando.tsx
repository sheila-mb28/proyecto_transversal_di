import { LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react'
import '../../styles/comunes/Cargando.css';

interface Props {
  texto: string;
}

function Cargando({ texto }: Props) {

  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const temporizador = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(temporizador)
  }, [])

  if (!visible) return null

  return (
    <p className="cargando">
      <LoaderCircle className="cargando-icono" size={20} aria-hidden="true" />
      {texto}
    </p>
  );
}

export default Cargando;