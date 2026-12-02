import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yuhongchen-leo.github.io',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
