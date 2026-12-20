import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/KEFENE/" : "/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "animation", test: /gsap|framer-motion|motion-dom|lenis/ },
          ],
        },
      },
    },
  },
  plugins: [react(), tailwind()],
});
