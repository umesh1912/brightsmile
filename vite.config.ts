import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  // In development the API runs separately (npm run dev starts both); in production it serves the site itself.
  server: { proxy: { '/api': 'http://localhost:8787' } },
});
