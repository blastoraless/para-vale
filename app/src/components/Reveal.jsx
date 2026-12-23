import { useEffect, useRef, useState } from "react";

// Hace aparecer su contenido suavemente cuando entra en pantalla.
export default function Reveal({
  as: Tag = "div",
  variante = "",
  delay = 0,
  className = "",
  umbral = 0.18,
  activo, // si se pasa, controla la aparición manualmente
  style,
  children,
  ...resto
}) {
  const ref = useRef(null);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    if (activo !== undefined) return;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisto(true);
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisto(true);
          io.disconnect();
        }
      },
      { threshold: umbral, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [activo, umbral]);

  const mostrar = activo !== undefined ? activo : visto;

  return (
    <Tag
      ref={ref}
      className={`reveal ${variante} ${mostrar ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...resto}
    >
      {children}
    </Tag>
  );
}
