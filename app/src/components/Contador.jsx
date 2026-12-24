import { useEffect, useState } from "react";
import { FECHA_INICIO } from "../config.js";
import "./Contador.css";

export const CLAVE_SI = "vale-dijo-si-v2"; // cambiar el nombre reinicia el contador guardado

// Fecha de inicio: la configurada en config.js o, si está vacía,
// el momento en que Vale tocó "Sí" (guardado en su celular).
function fechaInicio() {
  if (FECHA_INICIO) {
    const f = new Date(FECHA_INICIO);
    if (!Number.isNaN(f.getTime())) return f;
  }
  let guardado = null;
  try {
    guardado = Number(localStorage.getItem(CLAVE_SI));
  } catch {
    /* almacenamiento no disponible */
  }
  return new Date(guardado || Date.now());
}

function partes(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
  };
}

const dos = (n) => String(n).padStart(2, "0");

export default function Contador() {
  const [inicio] = useState(fechaInicio);
  const [ahora, setAhora] = useState(() => Date.now());

  useEffect(() => {
    let id;
    const tic = () => {
      setAhora(Date.now());
      id = setTimeout(tic, 1000 - (Date.now() % 1000) + 5);
    };
    id = setTimeout(tic, 1000 - (Date.now() % 1000) + 5);
    return () => clearTimeout(id);
  }, []);

  const p = partes(ahora - inicio.getTime());
  const celdas = [
    { valor: String(p.dias), etiqueta: p.dias === 1 ? "Día" : "Días" },
    { valor: dos(p.horas), etiqueta: "Horas" },
    { valor: dos(p.minutos), etiqueta: "Minutos" },
    { valor: dos(p.segundos), etiqueta: "Segundos" },
  ];

  return (
    <div className="contador">
      <p className="contador-titulo">Desde el comienzo de nuestra historia ❤️</p>
      <div className="contador-celdas" role="timer" aria-live="off">
        {celdas.map((c, i) => (
          <div className="celda" key={c.etiqueta + i}>
            <span className="celda-num" key={c.valor}>
              {c.valor}
            </span>
            <span className="celda-txt">{c.etiqueta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
