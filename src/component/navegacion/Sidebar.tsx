import '../../styles/navegacion/Sidebar.css';
import AppBtn from '../comunes/AppBtn.tsx';
import { MapPin, UtensilsCrossed, CalendarDays } from 'lucide-react';

interface Props {
  cambiarSeccion: (seccion: string) => void;
  seccionActual: string;
}

function Sidebar({cambiarSeccion, seccionActual}: Props) {
  return(
    <div className="sidebar">
            <AppBtn title="Lugares" icono={<MapPin size={20} aria-hidden="true" />} activo={seccionActual === 'Lugares'} alPulsar={() => cambiarSeccion('Lugares')}/>
      <AppBtn title="Cocina" icono={<UtensilsCrossed size={20} aria-hidden="true" />} activo={seccionActual === 'Cocina'} alPulsar={() => cambiarSeccion('Cocina')}/>
      <AppBtn title="Fiestas" icono={<CalendarDays size={20} aria-hidden="true" />} activo={seccionActual === 'Fiestas'} alPulsar={() => cambiarSeccion('Fiestas')}/>
    </div>
  );
}

export default Sidebar;