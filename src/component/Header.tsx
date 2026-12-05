import { useState, useEffect } from 'react';
import '../styles/Header.css';
import logo from '../assets/logo.png';
import TemaBtn from './TemaBtn.tsx';

function Header(){

  const [hora, setHora] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
      const intervalo = setInterval(() => {
      setHora(new Date().toLocaleTimeString());
    }, 1000);

    // Limpieza al desmontar el componente (obligatorio con intervalos)
    return () => clearInterval(intervalo);
  }, []);

  return(
    <div className="header">
      <div className="header-empresa">
        <img className="header-logo" src={logo} alt="Logo de Gastroruta" />
        <span className="header-nombre">Gastroruta</span>
      </div>

      <div className="header-derecha">
        <div className="header-hora">{hora}</div>
        <TemaBtn />
      </div>
    </div>
  );
}

export default Header;