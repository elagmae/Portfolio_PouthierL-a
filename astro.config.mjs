// @ts-check
import { defineConfig , fontProviders } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://elagmae.github.io',
  base: '/Portfolio_PouthierL-a/',
  integrations: [react()],
  output: 'static',
  fonts: [
  {
    provider: fontProviders.google(),
    name: 'Inter',
    cssVariable: '--font-inter',
  },
  ],
});