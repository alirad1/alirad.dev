// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://alirad.dev',
  fonts: [
    {
      // astro downloads this at build time, so nothing loads from google on the live site
      provider: fontProviders.google(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font',
      weights: ['400 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwind()],
  },
});
