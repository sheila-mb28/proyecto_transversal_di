import { useState } from 'react';
import './styles/App.css';
import Header from './component/navegacion/Header.tsx';
import Sidebar from './component/navegacion/Sidebar.tsx';
import Lugares from './views/Lugares.tsx';
import Cocina from './views/Cocina.tsx';
import Fiestas from './views/Fiestas.tsx';
import { useTemaStore } from './store/useTemaStore';
import { usePaisStore } from './store/usePaisStore';
import BuscadorPais from './component/navegacion/BuscadorPais';

function App() {
  
  const [seccion, setSeccion] = useState('Lugares');
  const tema = useTemaStore((s) => s.tema);
  const pais = usePaisStore((s) => s.pais);


  return (
    <div className={tema === "light" ? "pagina-entera" : "pagina-entera tema-dark"}>
      <Header />
      
      <div className="main-area">
        <Sidebar cambiarSeccion={setSeccion} seccionActual={seccion}/>
        <main id="panel_central">
          {pais === null && <BuscadorPais />}
          {seccion === 'Lugares' && <Lugares />}
          {seccion === 'Cocina' && <Cocina />}
          {seccion === 'Fiestas' && <Fiestas />}
        </main>
      </div>
    </div>
  )
}

export default App