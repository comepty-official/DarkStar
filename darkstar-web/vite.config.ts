import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Change '/darkstar/' to '/<your-repo-name>/' or '/' for a custom domain
    base: process.env.VITE_BASE_PATH || '/darkstar/',
    build: {
        outDir: 'dist',
        sourcemap: false,
    },
});