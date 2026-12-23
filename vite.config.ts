import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Root base '/' matches user-site GitHub Pages hosting (https://agusaghem.github.io/).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
