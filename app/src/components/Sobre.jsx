import { useEffect, useRef, useState } from "react";
import Corazon from "./Corazon.jsx";
import "./Sobre.css";

// Portada: sobre cerrado que se abre al tocarlo.
// Fases: cerrado → abriendo (sello, solapa, carta saliendo) → abierto.
export default function Sobre({ onAbierto }) {
  const [fase, setFase] = useState("cerrado");
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const abrir = () => {
    if (fase !== "cerrado") return;
    setFase("abriendo");
    if (navigator.vibrate) navigator.vibrate(18);
    timers.current.push(
      setTimeout(() => {
        setFase("abierto");
        onAbierto?.();
      }, 2900)
    );
  };

  const teclado = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrir();
    }
  };

  return (
    <section className={`portada fase-${fase}`}>
      <div className="portada-arriba">
        <p className="portada-eyebrow">
          <Corazon size={11} /> para vos <Corazon size={11} />
        </p>
        <h1 className="portada-titulo">
          Una pequeña sorpresa
          <br />
          para vos, <span className="script">Vale</span> ❤️
        </h1>
      </div>

      <div
        className="sobre"
        role="button"
        tabIndex={0}
        aria-label="Abrir el sobre"
        onClick={abrir}
        onKeyDown={teclado}
      >
        <div className="sobre-cuerpo">
          <div className="sobre-fondo" />
          <div className="sobre-papel">
            <span className="papel-para">Para</span>
            <span className="papel-nombre">Vale</span>
            <span className="papel-linea">
              <Corazon size={12} />
            </span>
            <span className="papel-sub">con todo mi cariño</span>
          </div>
          <div className="sobre-lado izq" />
          <div className="sobre-lado der" />
          <div className="sobre-abajo" />
          <div className="sobre-solapa" />
          <div className="sobre-sello">
            <Corazon size={22} />
          </div>
        </div>
        <div className="sobre-sombra" />
      </div>

      <p className="portada-pista" aria-live="polite">
        {fase === "abierto" ? (
          <>
            seguí bajando <span className="flecha">↓</span>
          </>
        ) : (
          "tocá el sobre para abrirlo"
        )}
      </p>
    </section>
  );
}
