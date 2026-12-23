import { forwardRef } from "react";
import { BLOQUES } from "../carta.js";
import { FOTOS } from "../config.js";
import Reveal from "./Reveal.jsx";
import Polaroid from "./Polaroid.jsx";
import Corazon from "./Corazon.jsx";
import "./Carta.css";

const Carta = forwardRef(function Carta(_, ref) {
  let primerParrafo = true;

  return (
    <section className="carta-seccion" ref={ref}>
      <article className="carta">
        <Reveal as="header" className="carta-cabecera">
          <span className="carta-sello">
            <Corazon size={16} />
          </span>
          <p className="carta-para">Para</p>
          <h2 className="carta-nombre">Vale</h2>
          <div className="ornamento">
            <Corazon size={10} />
          </div>
        </Reveal>

        <div className="carta-cuerpo">
          {BLOQUES.map((b, i) => {
            if (b.tipo === "foto") {
              return (
                <Reveal key={i} variante="foto" className="carta-foto" umbral={0.25}>
                  <Polaroid foto={FOTOS[b.clave]} giro={b.giro} />
                </Reveal>
              );
            }
            const clases = [
              "carta-parrafo",
              primerParrafo ? "primero" : "",
              b.destacado ? "destacado" : "",
              b.cierre ? "cierre" : "",
            ].join(" ");
            primerParrafo = false;
            return (
              <Reveal as="p" key={i} className={clases} delay={i === 0 ? 250 : 0}>
                {b.texto}
              </Reveal>
            );
          })}
        </div>

        <Reveal className="carta-firma" delay={150}>
          <span className="firma-nombre">Blas</span>
          <Corazon size={14} className="firma-corazon" />
        </Reveal>
      </article>
    </section>
  );
});

export default Carta;
