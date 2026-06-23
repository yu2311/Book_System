import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 设为仓库名，便于部署到 GitHub Pages：
// https://<user>.github.io/Book_System/
export default defineConfig({
  plugins: [react()],
  base: '/Book_System/',
});
