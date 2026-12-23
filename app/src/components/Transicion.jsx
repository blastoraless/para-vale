import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal.jsx";
import Corazon from "./Corazon.jsx";
import "./Transicion.css";

const FRASE = "Pero toca lo siguiente...";

// Momento previo a la pregunta. "Texto o te lo digo de frente" se vuelve
// una pequeña elección: las dos opciones llevan a la pregunta.
export default function Transicion({ onContinuar }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [eleccion, setEleccion] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const elegir = (tipo) => {
    if (eleccion) return;
    setEleccion(tipo);
    timer.current = setTimeout(onContinuar, tipo === "frente" ? 3400 : 1900);
  };

  const palabras = FRASE.split(" ");
  const base = 300;
  const finFrase = base + palabras.length * 260;

  return (
    <section ref={ref} className={`transicion ${visible ? "visible" : ""}`}>
      <p className="trans-frase" aria-label={FRASE}>
        {palabras.map((p, i) => (
          <span key={i} className="palabra" style={{ "--d": `${base + i * 260}ms` }} aria-hidden="true">
            {p}
            {i < palabras.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </p>

      <svg className="trans-linea" viewBox="0 0 220 40" aria-hidden="true" style={{ "--d": `${finFrase}ms` }}>
        <path
          d="M2 20 H86 C92 20 94 10 100 10 C106 10 110 16 110 20 C110 16 114 10 120 10 C126 10 128 20 134 20 H218"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <Reveal as="p" className="trans-pregunta" activo={visible} delay={finFrase + 900}>
        Texto o te lo digo de frente
      </Reveal>

      <div className="trans-opciones-zona">
        <Reveal className={`trans-opciones ${eleccion ? "elegido" : ""}`} activo={visible} delay={finFrase + 1900}>
          <button className="btn btn-suave" onClick={() => elegir("texto")}>
            Por texto 💌
          </button>
          <button className="btn btn-suave" onClick={() => elegir("frente")}>
            De frente 😳
          </button>
        </Reveal>

        {eleccion && (
          <div className="trans-respuesta" aria-live="polite">
            {eleccion === "texto" ? (
              <p className="resp-principal">Entonces te lo escribo…</p>
            ) : (
              <>
                <p className="resp-principal">Levantá la mirada… 👀</p>
                <p className="resp-sub">(Y por las dudas, también te lo dejo escrito)</p>
              </>
            )}
            <Corazon size={18} className="resp-corazon" />
          </div>
        )}
      </div>
    </section>
  );
}
