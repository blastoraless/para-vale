import { useMemo } from "react";
import Corazon from "./Corazon.jsx";
import "./CorazonesFlotantes.css";

// Corazones muy sutiles que suben lentamente por el fondo.
export default function CorazonesFlotantes({ cantidad = 11 }) {
  const corazones = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => ({
        id: i,
        left: (i / cantidad) * 100 + Math.random() * (100 / cantidad),
        size: 10 + Math.random() * 16,
        dur: 16 + Math.random() * 14,
        delay: -Math.random() * 30,
        sway: 10 + Math.random() * 26,
        opacity: 0.12 + Math.random() * 0.16,
      })),
    [cantidad]
  );

  return (
    <div className="flotantes" aria-hidden="true">
      {corazones.map((c) => (
        <span
          key={c.id}
          className="flotante"
          style={{
            left: `${c.left}%`,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
            "--sway": `${c.sway}px`,
            "--op": c.opacity,
          }}
        >
          <Corazon size={c.size} />
        </span>
      ))}
    </div>
  );
}
