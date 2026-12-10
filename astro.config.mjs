import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sidleshamcommunityhub.co.uk',
  build: { format: 'file' }   // produces about.html, not about/index.html
});
