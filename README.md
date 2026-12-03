# vite-preprocesscss-import-url

`preprocessCSS` inlines CSS `@import`s without rebasing relative `url()` paths.

```bash
npm install
node repro.mjs
```

Prints `url(./image.png)`. Expected `url(./lib/image.png)`, because the CSS is returned for `src/a.css` and the image is at `src/lib/image.png`.

`node repro-lcss.mjs` shows the same with `css.transformer: 'lightningcss'`.

`npx vite build` imports `src/a.css` from `src/main.js` and resolves the image correctly (it is inlined as a data URI in `dist/assets/*.css`).
