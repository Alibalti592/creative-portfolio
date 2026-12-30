# Ali Balti, creative marketing portfolio

One idea: **remove the decoration.** Off-white is the work, lime is the strategy.
The cursor is a lens that uncovers the thinking under each piece.

## Run it

```bash
npm install
npm run dev       # local site
npm run deploy    # build and publish to Cloudflare Workers
```

## Change it

- **Content:** `src/data.ts` holds every project, case study and skill. Only add results that can be proved.
- **Look:** `src/creative.css`. **Motion:** `src/effects.ts` (GSAP and Lenis, off under `prefers-reduced-motion`).
- **CV:** `public/cv/`.
- **Address:** if the site moves to another domain, replace the URL in `index.html`, `public/robots.txt`, `public/sitemap.xml` and the CV's Portfolio link.

Fonts: Anybody, Instrument Sans and Instrument Serif (SIL Open Font License), self-hosted.
