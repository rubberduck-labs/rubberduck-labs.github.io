import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PAGES, mdFile, toMarkdown } from './src/machine/content';

// På GitHub Pages leveres public/404.html for /live/ (siden er bevisst en «404»). Her gjør dev-serveren det samme,
// så live-siden kan åpnes lokalt på http://localhost:5194/live/. Gjelder bare «vite dev», ikke bygget.
function liveDevPage(): Plugin {
  return {
    name: 'live-dev-page',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] === '/live-avatars.js') {
          req.url = '/src/live/avatars.ts';
          return next();
        }
        if (!req.url || !/^\/live(\/|\?|$)/.test(req.url)) return next();
        try {
          const html = readFileSync(resolve(server.config.root, 'public/404.html'), 'utf-8');
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(html);
        } catch {
          next();
        }
      });
    },
  };
}

// Maskinversjonen av siden som markdown: /index.md, /team.md, /jobb.md ... (samme innhold som /#/machine/...).
// Skrives i bygget og leveres av dev-serveren.
function machineMarkdown(): Plugin {
  return {
    name: 'machine-markdown',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const page = PAGES.find((p) => mdFile(p) === req.url?.split('?')[0]);
        if (!page) return next();
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        res.end(toMarkdown(page));
      });
    },
    generateBundle() {
      for (const page of PAGES) {
        this.emitFile({ type: 'asset', fileName: mdFile(page).slice(1), source: toMarkdown(page) });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), liveDevPage(), machineMarkdown()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  base: "/",
  build: {
    outDir: "docs",
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      input: [resolve('index.html'), resolve('src/live/avatars.ts')],
      output: {
        entryFileNames: (chunk) => chunk.name === 'avatars' ? 'live-avatars.js' : 'assets/[name]-[hash].js',
      },
    },
  }
});
