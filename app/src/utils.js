// Desplazamiento suave con curva propia (más lento y delicado que el nativo).
// Se cancela si ella toca o desliza la pantalla mientras se mueve.
export function scrollSuave(destinoY, duracion = 1800) {
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const inicioY = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const destino = Math.max(0, Math.min(destinoY, max));
  const distancia = destino - inicioY;
  if (reducido || Math.abs(distancia) < 2) {
    window.scrollTo(0, destino);
    return;
  }
  let cancelado = false;
  const cancelar = () => (cancelado = true);
  window.addEventListener("touchstart", cancelar, { passive: true, once: true });
  window.addEventListener("wheel", cancelar, { passive: true, once: true });

  const curva = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const t0 = performance.now();
  const paso = (ahora) => {
    if (cancelado) return;
    const t = Math.min(1, (ahora - t0) / duracion);
    window.scrollTo(0, inicioY + distancia * curva(t));
    if (t < 1) requestAnimationFrame(paso);
    else {
      window.removeEventListener("touchstart", cancelar);
      window.removeEventListener("wheel", cancelar);
    }
  };
  requestAnimationFrame(paso);
}

export function scrollAElemento(el, { offset = 0, duracion } = {}) {
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  scrollSuave(y, duracion);
}

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));
