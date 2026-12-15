// Bundles src/main.js (+ three.js) and inlines it into src/template.html -> index.html
import { build } from 'esbuild';
import fs from 'node:fs';

const result = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  legalComments: 'none',
  write: false,
});

const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const template = fs.readFileSync('src/template.html', 'utf8');
fs.writeFileSync('index.html', template.replace('<!--BUNDLE-->', () => `<script>${js}</script>`));
console.log('index.html written:', (fs.statSync('index.html').size / 1024).toFixed(0), 'KB');
