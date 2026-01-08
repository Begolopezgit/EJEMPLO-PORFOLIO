import { defineConfig } from "vite";
export default defineConfig({
  server: {
    watch: {
      usePolling: true, // <---necesario desde actualización WSL 1 a WSL 2, para que actualice cambios en ficheros
      interval: 100,
    },
  },
});
