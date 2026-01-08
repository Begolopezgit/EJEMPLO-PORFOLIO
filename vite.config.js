import { resolveConfig } from "vite";
import { defineConfig } from "vite";
import { resolve } from "path";
export default defineConfig({
  server: {
    watch: {
      usePolling: true, // <---necesario desde actualización WSL 1 a WSL 2, para que actualice cambios en ficheros
      interval: 100,
    },
  },
  base: "/EJEMPLO-PORFOLIO",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
  },
});
