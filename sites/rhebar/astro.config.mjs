// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rhebar.com.my',
  vite: {
    server: {
      allowedHosts: ['rhebar.com.my', 'www.rhebar.com.my', 'localhost', '127.0.0.1'],
    },
  },
});
