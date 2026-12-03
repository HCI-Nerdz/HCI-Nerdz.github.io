import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const root = path.dirname(fileURLToPath(import.meta.url));

/** `trailingSlash: 'always'` 404s a public app at /name/ even when public/name/index.html exists. */
function publicDirectoryIndex() {
  return {
    name: 'public-directory-index',
    configureServer(server) {
      server.middlewares.stack.unshift({
        route: '',
        handle(req, _res, next) {
          const raw = req.url ?? '';
          const q = raw.indexOf('?');
          const pathname = q === -1 ? raw : raw.slice(0, q);
          const search = q === -1 ? '' : raw.slice(q);
          if (pathname.length > 1 && pathname.endsWith('/')) {
            const rel = pathname.slice(1, -1);
            const index = path.join(root, 'public', rel, 'index.html');
            if (fs.existsSync(index)) req.url = `/${rel}/index.html${search}`;
          }
          next();
        },
      });
    },
  };
}

export default defineConfig({
  site: 'https://hci-nerdz.github.io',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [publicDirectoryIndex()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
