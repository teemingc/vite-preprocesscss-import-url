import { preprocessCSS, resolveConfig } from 'vite';
import path from 'node:path';
const config = await resolveConfig({ css: { transformer: 'lightningcss' } }, 'build');
const r = await preprocessCSS("@import './lib/style2.css';", path.resolve('src/a.css'), config);
console.log(r.code);
