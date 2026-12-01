import { useState } from 'react';
import './styles/App.css';
import Header from './component/Header.tsx';
import Sidebar from './component/Sidebar.tsx';
import Flores from './views/Flores.tsx';
import Arboles from './views/Arboles.tsx';
import Comestibles from './views/Comestibles.tsx';
import { useTemaStore } from './store/useTemaStore';

function App() {
  
  const [seccion, setSeccion] = useState('Flores');
  const tema = useTemaStore((s) => s.tema);

  /*
  Es la línea que lee el tema actual desde la pizarra y lo guarda en una variable local llamada tema.
  Es la forma de entrar en la oficina y mirar la pizarra. Funciona como un hook, igual que useState, 
  pero con una diferencia importante: la pizarra no es de este componente, es de toda la app. App, 
  TemaBtn y cualquier otro pueden mirar la misma.

  (s) => s.tema

  Es una función pequeña que le pasas a useTemaStore para decirle qué cosa quieres ver.
      s es la pizarra entera, con todo lo que tiene escrito: tema y cambiarTema.
      s.tema significa "de toda la pizarra, solo me interesa el cartel del tema".
  */

  return (
    <div className={tema === "light" ? "pagina-entera" : "pagina-entera tema-dark"}>
      <Header />
      <div className="main-area">
        <Sidebar cambiarSeccion={setSeccion} seccionActual={seccion}/>
        <main id="panel_central">
          {seccion === 'Flores' && <Flores />}
          {seccion === 'Árboles' && <Arboles />}
          {seccion === 'Comestibles' && <Comestibles />}
        </main>
      </div>
    </div>
  )
}

export default App