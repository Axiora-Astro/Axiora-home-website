// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.axiora.software',
  integrations: [
    icon({
      include: {
        // Only these icons ship. Add a name here before using it.
        tabler: [
          'arrow-right', 'arrow-up', 'brand-facebook', 'brand-google', 'brand-linkedin', 'brand-whatsapp', 'camera',
          'chart-bar', 'check', 'chevron-down', 'circle-check', 'file-text', 'folder-open', 'layout-dashboard',
          'login', 'logout', 'mail', 'menu-2', 'message', 'moon', 'sun', 'table', 'user-edit', 'x',
        ],
      },
    }),
  ],
});
