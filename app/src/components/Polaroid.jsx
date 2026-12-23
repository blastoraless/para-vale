import { NOMBRES } from "../config.js";
import Corazon from "./Corazon.jsx";
import "./Polaroid.css";

// Cuadro estilo polaroid. Si no hay foto, queda el espacio reservado.
export default function Polaroid({ foto, giro = 0, pie = NOMBRES, className = "" }) {
  const src = foto ? `${import.meta.env.BASE_URL}fotos/${foto}` : null;
  return (
    <figure className={`polaroid ${className}`} style={{ "--giro": `${giro}deg` }}>
      <span className="cinta" aria-hidden="true" />
      <div className={`polaroid-foto ${src ? "" : "vacia"}`}>
        {src ? (
          <img src={src} alt={pie} loading="lazy" decoding="async" />
        ) : (
          <div className="polaroid-espacio" aria-hidden="true">
            <Corazon size={34} relleno="none" trazo="currentColor" />
          </div>
        )}
      </div>
      <figcaption>{pie}</figcaption>
    </figure>
  );
}
