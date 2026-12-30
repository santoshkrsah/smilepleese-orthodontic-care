// npm run build: writes the pages and scripts into site/
import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
import * as pages from './src/pages.mjs';
await Promise.all([
  ...Object.entries(pages).map(([name, html]) => writeFile(`site/${name}.html`, html)),
  build({ entryPoints: { app: 'src/main.js', page: 'src/page.js' }, bundle: true, minify: true, target: 'es2020', outdir: 'site' }),
]);
