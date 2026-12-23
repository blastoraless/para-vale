import { FOTOS } from "../config.js";
import Contador from "./Contador.jsx";
import Polaroid from "./Polaroid.jsx";
import Corazon from "./Corazon.jsx";
import "./Final.css";

// Pantalla final: mensaje de celebración, contador y una última polaroid.
export default function Final({ onReleer }) {
  return (
    <section className="final">
      <div className="final-corazon" style={{ "--d": "300ms" }}>
        <Corazon size={44} />
      </div>

      <h1 className="final-titulo aparece" style={{ "--d": "700ms" }}>
        Sabía que ibas a decir que sí ❤️
      </h1>

      <div className="final-mensaje">
        <p className="aparece" style={{ "--d": "1900ms" }}>
          Y ahora sí, oficialmente comienza nuestra historia.
        </p>
        <p className="aparece" style={{ "--d": "3300ms" }}>
          Te prometo cuidarte, hacerte feliz, enamorarme de vos cada día y demostrarte lo especial
          que sos para mí.
        </p>
        <p className="final-firma aparece" style={{ "--d": "4900ms" }}>
          Te quiero muchísimo, Vale.
        </p>
      </div>

      <div className="ornamento aparece" style={{ "--d": "5900ms" }}>
        <Corazon size={10} />
      </div>

      <div className="final-contador aparece" style={{ "--d": "6400ms" }}>
        <Contador />
      </div>

      <div className="final-foto aparece" style={{ "--d": "7400ms" }}>
        <Polaroid foto={FOTOS.final} giro={-2} />
        <p className="final-pie">y esto recién empieza…</p>
      </div>

      <button className="btn btn-suave final-releer aparece" style={{ "--d": "8200ms" }} onClick={onReleer}>
        Volver a leer la carta 💌
      </button>
    </section>
  );
}
