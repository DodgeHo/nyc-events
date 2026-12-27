// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
integrations: [react()],
  adapter: cloudflare(),
  vite: {
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    plugins: [tailwindcss()], 
    ssr: {
      optimizeDeps: {
        include: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      },
    },
  },
});