// Import Vite's config helper.
import { defineConfig } from "vite";
// Import the React plugin so Vite understands JSX.
import react from "@vitejs/plugin-react";
// Import the Tailwind CSS v4 plugin (no tailwind.config.js needed).
import tailwindcss from "@tailwindcss/vite";

// Export the Vite configuration.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
