import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL(".", import.meta.url));

// El código fuente vive en app/ y el resultado compilado se escribe en la
// raíz del repo (index.html + assets/), que es lo que publica GitHub Pages.
export default defineConfig({
  root: "app",
  base: "./",
  plugins: [react()],
  build: {
    outDir: raiz,
    emptyOutDir: false,
    assetsDir: "assets",
  },
});
