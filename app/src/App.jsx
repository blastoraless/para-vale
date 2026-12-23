import { useEffect, useRef, useState } from "react";
import Sobre from "./components/Sobre.jsx";
import Carta from "./components/Carta.jsx";
import Transicion from "./components/Transicion.jsx";
import Pregunta from "./components/Pregunta.jsx";
import Celebracion from "./components/Celebracion.jsx";
import Final from "./components/Final.jsx";
import CorazonesFlotantes from "./components/CorazonesFlotantes.jsx";
import { CLAVE_SI } from "./components/Contador.jsx";
import { scrollAElemento } from "./utils.js";

// Etapas: "historia" (sobre → carta → transición → pregunta) y "final".
export default function App() {
  const [etapa, setEtapa] = useState("historia");
  const [abierto, setAbierto] = useState(false);
  const [preguntar, setPreguntar] = useState(false);
  const [disparo, setDisparo] = useState(null);
  const [cortina, setCortina] = useState(false);
  const [reinicio, setReinicio] = useState(0);

  const cartaRef = useRef(null);
  const preguntaRef = useRef(null);
  const timers = useRef([]);

  const luego = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Mientras el sobre está cerrado no se puede desplazar la página.
  useEffect(() => {
    document.body.classList.toggle("bloqueado", etapa === "historia" && !abierto);
  }, [etapa, abierto]);

  // Al abrirse el sobre: aparece la carta y la página baja suavemente hacia ella.
  useEffect(() => {
    if (!abierto) return;
    const id = setTimeout(() => scrollAElemento(cartaRef.current, { offset: 8, duracion: 2400 }), 250);
    return () => clearTimeout(id);
  }, [abierto]);

  // Al elegir "texto" o "de frente": aparece la pregunta y bajamos hasta ella.
  useEffect(() => {
    if (!preguntar) return;
    const id = setTimeout(() => scrollAElemento(preguntaRef.current, { duracion: 1900 }), 120);
    return () => clearTimeout(id);
  }, [preguntar]);

  const alDecirSi = (origen) => {
    try {
      if (!localStorage.getItem(CLAVE_SI)) localStorage.setItem(CLAVE_SI, String(Date.now()));
    } catch {
      /* sin almacenamiento: el contador arranca igual desde ahora */
    }
    setDisparo({ ...origen, id: Date.now() });
    luego(() => setCortina(true), 1700);
    luego(() => {
      setEtapa("final");
      window.scrollTo(0, 0);
      // Una segunda lluvia suave para recibir la pantalla final
      setDisparo({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, id: Date.now() });
    }, 2650);
    luego(() => setCortina(false), 2900);
  };

  const releer = () => {
    setCortina(true);
    luego(() => {
      window.scrollTo(0, 0);
      setEtapa("historia");
      setAbierto(false);
      setPreguntar(false);
      setDisparo(null);
      setReinicio((n) => n + 1);
    }, 900);
    luego(() => setCortina(false), 1100);
  };

  return (
    <>
      <div className="fondo" aria-hidden="true" />
      <CorazonesFlotantes />

      <main className="app" key={reinicio}>
        {etapa === "historia" ? (
          <>
            <Sobre onAbierto={() => setAbierto(true)} />
            {abierto && (
              <>
                <Carta ref={cartaRef} />
                <Transicion onContinuar={() => setPreguntar(true)} />
                {preguntar && <Pregunta ref={preguntaRef} onSi={alDecirSi} />}
              </>
            )}
          </>
        ) : (
          <Final onReleer={releer} />
        )}
      </main>

      <Celebracion disparo={disparo} />
      <div className={`cortina ${cortina ? "on" : ""}`} aria-hidden="true" />
    </>
  );
}
