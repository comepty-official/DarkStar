import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Repo name is DarkStar (case-sensitive on GitHub Pages), or '/' for a custom domain
    base: process.env.VITE_BASE_PATH || '/DarkStar/',
    build: {
        outDir: 'dist',
        sourcemap: false,
    },
});