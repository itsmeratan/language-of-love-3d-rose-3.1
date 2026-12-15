# 🌹 Rose of a Thousand Loves

A 3D rose built entirely from **"I love you" in 80+ languages**. Every petal, leaf and the stem is made of text.

- **Drag** to rotate · **scroll / pinch** to zoom in until each word is readable · **right-drag** (or two-finger drag) to pan
- **Hover** (or tap) any word to see which language it is
- Four colour themes, auto-rotate toggle, reset view, save image, fullscreen
- Works on desktop and mobile, no backend, no API keys

## Deploy (GitHub Pages)

1. Create a new GitHub repository and upload everything in this folder (at minimum `index.html`).
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

`index.html` is fully self-contained (three.js is bundled inside), so it also works on Netlify, Vercel, Cloudflare Pages, or any static host. Just drop the file in.

## Edit and rebuild (optional)

The readable source is in `src/` (`main.js`, `template.html`). To change something:

```bash
npm install
npm run build     # regenerates index.html
```

Add or change languages in the `PHRASES` list at the top of `src/main.js`.
