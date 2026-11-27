import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Gnanesh_Gorle_Portfolio/',
  server: {
    port: 3000,
    open: false,
  },
});
