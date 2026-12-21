import '../../styles/comunes/AppBtn.css';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  alPulsar: () => void;
  activo?: boolean;
    icono?: ReactNode;
}

function NavBtn({title, alPulsar, activo, icono}: Props){
  return(
    <button className={activo ? 'app-btn activo' : 'app-btn'} onClick={alPulsar}>{icono}{title}</button>
  )
}

export default NavBtn;