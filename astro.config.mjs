import { defineConfig } from 'astro/config';
import fs from 'node:fs/promises';
import { transform } from 'esbuild';

// Стискає JS з public/js у готовій збірці. Вихідні файли лишаються читабельними.
const minifyPublicJs = {
  name: 'minify-public-js',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const jsDir = new URL('js/', dir);
      for (const name of await fs.readdir(jsDir)) {
        if (!name.endsWith('.js')) continue;
        const file = new URL(name, jsDir);
        const { code } = await transform(await fs.readFile(file, 'utf8'), { minify: true, charset: 'utf8' });
        await fs.writeFile(file, code);
      }
    },
  },
};

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' },
  integrations: [minifyPublicJs],
});
