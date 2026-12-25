import { useState, useEffect } from 'react';
import '../../styles/navegacion/Header.css';
import logo from '../../assets/logo.png';
import TemaBtn from '../comunes/TemaBtn.tsx';
import { usePaisStore } from '../../store/usePaisStore';
import BuscadorPais from './BuscadorPais.tsx';

function Header(){

  const [hora, setHora] = useState(() => new Date().toLocaleTimeString());
  const elegirPais = usePaisStore((state) => state.elegirPais);
  const pais = usePaisStore((state) => state.pais);
  const marcarNoEncontrado = usePaisStore((state) => state.marcarNoEncontrado);

  useEffect(() => {
      const intervalo = setInterval(() => {
      setHora(new Date().toLocaleTimeString());
    }, 1000);

    // Limpieza al desmontar el componente (obligatorio con intervalos)
    return () => clearInterval(intervalo);
  }, []);

  return(
    <div className="header">
      <div className="header-empresa" onClick={() => { elegirPais(null); marcarNoEncontrado(false); }}>
        <img className="header-logo" src={logo} alt="Logo de Gastroruta" />
        <span className="header-nombre">Gastroruta</span>
      </div>

      {pais !== null && <BuscadorPais />}

      <div className="header-derecha">
        <div className="header-hora">{hora}</div>
        <TemaBtn />
      </div>
    </div>
  );
}

export default Header;