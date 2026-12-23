# Para Vale ❤️

Página publicada con GitHub Pages (rama `main`, carpeta raíz).

## Estructura

- `app/` – código fuente (React + Vite)
  - `src/config.js` – **fecha de inicio del contador y fotos** (lo único que hace falta tocar)
  - `src/carta.js` – texto de la carta
  - `src/components/` – sobre, carta, transición, pregunta, celebración, final
  - `public/fotos/` – acá van las fotos
- `index.html` + `assets/` – versión compilada que publica GitHub Pages (no editar a mano)
- `app.py` – servidor Flask para verla en local (`python app.py` → http://127.0.0.1:5000)

## Agregar fotos

1. Copiá las fotos en `app/public/fotos/` (por ejemplo `nosotros1.jpg`).
2. En `app/src/config.js`, poné el nombre en `FOTOS` (`carta1: "nosotros1.jpg"`).
3. Compilá y publicá (abajo).

Conviene achicarlas antes (unos 1000 px de ancho) para que carguen rápido.

## Fecha del contador

En `app/src/config.js`, `FECHA_INICIO = "2026-12-24T21:30:00"`.
Si queda vacía, el contador arranca cuando Vale toca "Sí".

## Compilar y publicar

```bash
npm install        # solo la primera vez
npm run build      # genera index.html + assets/ en la raíz
git add -A && git commit -m "Actualizar página" && git push
```

GitHub Pages se actualiza solo en uno o dos minutos.
