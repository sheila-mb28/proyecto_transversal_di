import '../styles/Sidebar.css';
import AppBtn from './AppBtn.tsx';

interface Props {
  cambiarSeccion: (seccion: string) => void;
  seccionActual: string;
}

function Sidebar({cambiarSeccion, seccionActual}: Props) {
  return(
    <div className="sidebar">
      <AppBtn title="Lugares" activo={seccionActual === 'Lugares'} alPulsar={() => cambiarSeccion('Lugares')}/>
      <AppBtn title="Cocina" activo={seccionActual === 'Cocina'} alPulsar={() => cambiarSeccion('Cocina')}/>
      <AppBtn title="Fiestas" activo={seccionActual === 'Fiestas'} alPulsar={() => cambiarSeccion('Fiestas')}/>
    </div>
  );
}

export default Sidebar;