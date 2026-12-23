import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Corazon from "./Corazon.jsx";
import "./Pregunta.css";

const FRASES_NO = [
  "¿Estás segura?",
  "Pensalo otra vez 🥺",
  "¿De verdad?",
  "No me hagas eso 😭",
  "Mirá que me pongo triste…",
  "¿Y si tocás el otro? 👉",
  "Bueno, me escondo 🙈",
];

const Pregunta = forwardRef(function Pregunta({ onSi }, refSeccion) {
  const seccionRef = useRef(null);
  const noRef = useRef(null);
  const noSlotRef = useRef(null);
  const siRef = useRef(null);
  const ultimo = useRef(0);

  const [intentos, setIntentos] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [noSeFue, setNoSeFue] = useState(false);
  const [aceptado, setAceptado] = useState(false);

  const setRefs = (el) => {
    seccionRef.current = el;
    if (typeof refSeccion === "function") refSeccion(el);
    else if (refSeccion) refSeccion.current = el;
  };

  const escalaNo = Math.max(0.62, 1 - intentos * 0.06);
  const escalaSi = Math.min(1.35, 1 + intentos * 0.05);
  const textoNo = intentos === 0 ? "No" : FRASES_NO[Math.min(intentos, FRASES_NO.length) - 1];

  // El botón "No" se escapa: cada intento lo manda a otro lugar visible.
  const escapar = useCallback(() => {
    const ahora = performance.now();
    if (ahora - ultimo.current < 220 || noSeFue || aceptado) return;
    ultimo.current = ahora;
    if (navigator.vibrate) navigator.vibrate(10);
    setIntentos((n) => n + 1);
  }, [noSeFue, aceptado]);

  // Después de que cambia el texto (y el tamaño), calculamos la nueva posición.
  useLayoutEffect(() => {
    if (intentos === 0) return;
    if (intentos > FRASES_NO.length) {
      setNoSeFue(true);
      return;
    }
    const sec = seccionRef.current;
    const btn = noRef.current;
    const slot = noSlotRef.current;
    const si = siRef.current;
    if (!sec || !btn || !slot || !si) return;

    const rSec = sec.getBoundingClientRect();
    const rSlot = slot.getBoundingClientRect();
    const rSi = si.getBoundingClientRect();
    const w = btn.offsetWidth;
    const h = btn.offsetHeight;
    const s = escalaNo;
    const vw = w * s;
    const vh = h * s;
    const margen = 14;

    // Zona visible de la sección (en coordenadas de la sección)
    const top = Math.max(0, -rSec.top) + margen + 40;
    const bottom = Math.min(rSec.height, window.innerHeight - rSec.top) - margen - 20;
    const left = margen;
    const right = rSec.width - margen;

    // Origen del botón (sin transformar) relativo a la sección
    const ox = rSlot.left - rSec.left;
    const oy = rSlot.top - rSec.top;

    // Caja del botón "Sí" (para no taparlo)
    const si0 = {
      l: rSi.left - rSec.left - 26,
      r: rSi.right - rSec.left + 26,
      t: rSi.top - rSec.top - 26,
      b: rSi.bottom - rSec.top + 26,
    };

    // Posición visual actual del No
    const actualX = ox + pos.x + (w - vw) / 2;
    const actualY = oy + pos.y + (h - vh) / 2;

    let mejor = null;
    for (let i = 0; i < 40; i++) {
      const X = left + Math.random() * Math.max(1, right - left - vw);
      const Y = top + Math.random() * Math.max(1, bottom - top - vh);
      const pisaSi = X < si0.r && X + vw > si0.l && Y < si0.b && Y + vh > si0.t;
      const dist = Math.hypot(X - actualX, Y - actualY);
      if (!pisaSi && dist > 110) {
        mejor = { X, Y };
        break;
      }
      if (!pisaSi && (!mejor || dist > mejor.dist)) mejor = { X, Y, dist };
    }
    if (!mejor) mejor = { X: left, Y: top };

    setPos({ x: mejor.X - ox - (w - vw) / 2, y: mejor.Y - oy - (h - vh) / 2 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intentos]);

  // Listeners nativos: en táctil hay que frenar el toque antes de que sea "click"
  // (los de React son pasivos y no permiten preventDefault).
  useEffect(() => {
    const btn = noRef.current;
    if (!btn) return;
    const toque = (e) => {
      e.preventDefault();
      escapar();
    };
    const raton = (e) => {
      if (e.pointerType === "mouse") escapar();
    };
    // El click que sigue a un toque ya se contó; solo cuenta si viene del
    // teclado (sin toque previo reciente).
    const click = (e) => {
      e.preventDefault();
      if (performance.now() - ultimo.current > 900) escapar();
    };
    btn.addEventListener("touchstart", toque, { passive: false });
    btn.addEventListener("pointerenter", raton);
    btn.addEventListener("pointerdown", toque);
    btn.addEventListener("click", click);
    return () => {
      btn.removeEventListener("touchstart", toque);
      btn.removeEventListener("pointerenter", raton);
      btn.removeEventListener("pointerdown", toque);
      btn.removeEventListener("click", click);
    };
  }, [escapar]);

  const decirSi = () => {
    if (aceptado) return;
    setAceptado(true);
    if (navigator.vibrate) navigator.vibrate([20, 60, 30]);
    const r = siRef.current.getBoundingClientRect();
    onSi?.({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <section ref={setRefs} className={`pregunta ${aceptado ? "aceptado" : ""}`}>
      <div className="pregunta-brillo" aria-hidden="true" />

      <div className="pregunta-tarjeta">
        <div className="pregunta-corazones" aria-hidden="true">
          <Corazon size={12} />
          <Corazon size={18} />
          <Corazon size={12} />
        </div>

        <h2 className="pregunta-texto">
          <span className="pregunta-nombre">Vale,</span>
          <span className="pregunta-linea">¿Querés ser mi novia?</span>
        </h2>

        <div className={`pregunta-botones ${noSeFue ? "solo" : ""}`}>
          <div className="slot slot-si">
            <span className="si-centro">
            <button
              ref={siRef}
              className="btn btn-rojo btn-si"
              style={{ transform: `scale(${aceptado ? escalaSi * 1.08 : escalaSi})` }}
              onClick={decirSi}
            >
              Sí ❤️
            </button>
            </span>
          </div>
          <div className="slot slot-no" ref={noSlotRef}>
            <button
              ref={noRef}
              className={`btn btn-suave btn-no ${intentos > 0 ? "moviendo" : ""} ${noSeFue ? "se-fue" : ""}`}
              style={{
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${noSeFue ? 0 : escalaNo})`,
              }}
              aria-hidden={noSeFue}
              tabIndex={noSeFue ? -1 : 0}
            >
              <span key={intentos} className="no-texto">
                {textoNo}
              </span>
            </button>
          </div>
        </div>

        <p className={`pregunta-nota ${noSeFue ? "on" : ""}`} aria-live="polite">
          {noSeFue ? "El “No” se fue… creo que ya sabés la respuesta 😌" : "\u00a0"}
        </p>
      </div>
    </section>
  );
});

export default Pregunta;
