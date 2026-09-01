# Princess Aari Designer — Website

A single-page website for Princess Aari Designer, a fashion designer and Aari embroidery studio in Kumbakonam, Tamil Nadu.

## Run it

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:3000
```

`npm start` runs the same server without file-watching, for production.

## Project structure

```
princess-aari-designer/
├── index.html      → all page content, in one file
├── style.css        → all styling and the design system (colors, type, layout)
├── script.js        → nav, mobile menu, scroll reveal, gallery filter, lightbox
├── server.js        → tiny static file server (no framework, no build step)
├── package.json
└── assets/
    ├── hero/         → the main hero photograph
    ├── bridal/        → bridal-related photographs
    ├── blouses/       → designer blouse photographs
    ├── aari/          → close-up embroidery / craftsmanship / handwork shots
    └── gallery/       → embroidery detail shots used in the full gallery
```

## Where things live

- **Business info** (name, address, phone, Instagram, rating) — in `index.html`, in the Contact section near the bottom, and duplicated in the header's structured-data script tag.
- **Photos** — in `assets/`, organized by category as above. The `<img>` tags in `index.html` reference these paths directly.
- **Colors** — defined once as CSS variables at the top of `style.css`, under `:root`. Change a value there (e.g. `--wine`, `--gold`, `--magenta`) and it updates everywhere.
- **Text/copy** — directly in `index.html`, inside each `<section>`.

## Making changes

**Replace a photo:** drop a new image into the matching `assets/` subfolder and update its `src` in `index.html` (or just overwrite the existing file with the same name).

**Change colors:** edit the hex values in the `:root { ... }` block at the top of `style.css`.

**Change text:** edit the relevant heading/paragraph directly in `index.html`.

**Add a gallery image:** copy an existing `.m-item` block inside `<div class="masonry" id="masonry">` in `index.html`, point its `<img src>` at your photo, and set `data-cat` to one of `aari`, `blouses`, `bridal`, or `embroidery` so the filter buttons pick it up.

## Deploying

This is a fully static site (HTML/CSS/JS + images) — `server.js` only exists for local development. To deploy:

- **Static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages):** upload/point to the project folder as-is; `index.html` is the entry point. No build step is required.
- **Any Node host:** run `npm start`, which serves the same static files.

## Fixing a broken/unstyled Vercel deployment

If the live Vercel URL shows raw, unstyled text with bullet-point nav links and broken image icons, it means `index.html` loaded but `style.css`, `script.js`, and every image under `assets/` came back 404. This is a project-settings issue, not a code issue. Check, in this order:

1. **Root Directory.** In the Vercel dashboard → your project → **Settings → General → Root Directory.** If your Git repo has this folder nested inside another folder (e.g. you pushed a parent folder that *contains* `princess-aari-designer/`), Root Directory must be set to `princess-aari-designer` — otherwise Vercel serves `index.html` from the wrong path and every relative link (`style.css`, `script.js`, `assets/...`) 404s. If `index.html` sits at the very root of the repo, leave this blank.
2. **Framework Preset.** Settings → General → Build & Development Settings → set **Framework Preset to "Other."** Leave **Build Command**, **Install Command**, and **Output Directory** blank/off. This repo now also ships a `vercel.json` that pins these explicitly, so a fresh deploy should pick it up automatically — but if the project was created before you added `vercel.json`, double-check these fields still show as overridden/blank, then redeploy.
3. **Redeploy after any settings change.** Settings changes don't apply retroactively — trigger a new deployment (Deployments tab → ⋯ → Redeploy, or push a new commit) after adjusting Root Directory or Framework Preset.
4. **Confirm in DevTools.** Open the live URL → browser DevTools → Network tab → reload. If `style.css`/`script.js`/images show `404`, it confirms the path issue above. If they show `200` but the page is still unstyled, hard-refresh (Cmd/Ctrl+Shift+R) — it's a stale cache.
