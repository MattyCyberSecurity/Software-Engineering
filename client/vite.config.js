import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// strictPort: the server only allows http://localhost:5173 (CORS), so fail
// loudly if that port is taken instead of silently moving to another one.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
