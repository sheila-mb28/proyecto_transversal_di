import '../styles/Sidebar.css';
import AppBtn from './AppBtn.tsx';

interface Props {
  cambiarSeccion: (seccion: string) => void;
  seccionActual: string;
}

function Sidebar({cambiarSeccion, seccionActual}: Props) {
  return(
    <div className="sidebar">
      <AppBtn title="Flores" activo={seccionActual === 'Flores'} alPulsar={() => cambiarSeccion('Flores')}/>
      <AppBtn title="Árboles" activo={seccionActual === 'Árboles'} alPulsar={() => cambiarSeccion('Árboles')}/>
      <AppBtn title="Comestibles" activo={seccionActual === 'Comestibles'} alPulsar={() => cambiarSeccion('Comestibles')}/>
    </div>
  );
}

export default Sidebar;