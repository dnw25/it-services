import { defineConfig } from 'astro/config';

// SITE_URL: docelowa domena (np. https://twojadomena.pl) – potrzebna do linków kanonicznych i Open Graph.
export default defineConfig({
  site: process.env.SITE_URL || 'https://itservices-wojtczak.com',
});
