import { useEffect, useRef } from "react";

const COLORES = ["#e8a0a6", "#d97a82", "#f2c7c2", "#f7dcd3", "#c9636d", "#efb7a8", "#fbe9e4"];

function dibujarCorazon(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.9, -s * 0.2, -s * 0.45, -s * 0.95, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 0.45, -s * 0.95, s * 0.9, -s * 0.2, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function dibujarPetalo(ctx, s) {
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.38, s * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Celebración en canvas: una explosión suave de corazones desde el botón "Sí"
// y luego una lluvia de pétalos que se va apagando sola.
export default function Celebracion({ disparo }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!disparo) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const ajustar = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = [];
    const rand = (a, b) => a + Math.random() * (b - a);
    const color = () => COLORES[(Math.random() * COLORES.length) | 0];

    // Explosión inicial
    const n = reducido ? 18 : 64;
    for (let i = 0; i < n; i++) {
      const ang = rand(-Math.PI, 0) + rand(-0.35, 0.35);
      const vel = rand(4, 11);
      parts.push({
        x: disparo.x,
        y: disparo.y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 2,
        g: 0.16,
        drag: 0.975,
        size: rand(9, 20),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.06, 0.06),
        color: color(),
        forma: Math.random() < 0.7 ? "c" : "p",
        vida: 0,
        max: rand(110, 170),
        osc: rand(0, Math.PI * 2),
      });
    }

    // Lluvia de pétalos
    const inicio = performance.now();
    const duracionLluvia = reducido ? 0 : 7000;
    let ultimoPetalo = 0;

    let raf;
    const tick = (ahora) => {
      const t = ahora - inicio;
      const intervalo = 90 + 90 * (t / Math.max(1, duracionLluvia)); // cada vez caen menos
      if (t < duracionLluvia && ahora - ultimoPetalo > intervalo) {
        ultimoPetalo = ahora;
        const intensidad = 1 - t / duracionLluvia;
        if (Math.random() < 0.35 + intensidad * 0.6) {
          parts.push({
            x: rand(-20, W + 20),
            y: -24,
            vx: rand(-0.4, 0.4),
            vy: rand(0.9, 1.8),
            g: 0,
            drag: 1,
            size: rand(8, 16),
            rot: rand(0, Math.PI * 2),
            vr: rand(-0.03, 0.03),
            color: color(),
            forma: Math.random() < 0.55 ? "p" : "c",
            vida: 0,
            max: (H + 60) / 1.2,
            osc: rand(0, Math.PI * 2),
            lluvia: true,
          });
        }
      }

      ctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vida++;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.g;
        p.osc += 0.035;
        p.x += p.vx + (p.lluvia ? Math.sin(p.osc) * 0.7 : 0);
        p.y += p.vy;
        p.rot += p.vr;
        const fin = p.lluvia ? p.y > H + 30 : p.vida > p.max || p.y > H + 30;
        if (fin) {
          parts.splice(i, 1);
          continue;
        }
        const alfa = p.lluvia ? 0.85 : Math.min(1, (p.max - p.vida) / 40);
        ctx.save();
        ctx.globalAlpha = Math.max(0, alfa);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, p.forma === "p" ? Math.abs(Math.cos(p.osc)) * 0.5 + 0.5 : 1);
        ctx.fillStyle = p.color;
        if (p.forma === "c") dibujarCorazon(ctx, p.size);
        else dibujarPetalo(ctx, p.size);
        ctx.restore();
      }

      if (parts.length > 0 || t < duracionLluvia) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", ajustar);
    };
  }, [disparo]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 50, pointerEvents: "none" }}
    />
  );
}
