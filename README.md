# Bigsun Constructions (React)

React + Vite version of the Bigsun Constructions website.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Structure

- `src/data/content.js`: all site text, phone numbers and links in one place
- `src/components/`: one component per section (Header, Hero, Projects, Services, Contact, Cta, Footer) plus UI pieces
- `src/hooks/`: `useInView`, `useTick`, `useParallax`
- `src/lib/motion.js`: shared animation loop and inertial smooth scrolling
- `src/assets/`: images extracted from the original HTML
- `src/styles.css`: the original stylesheet, unchanged

## Deploy to Cloudflare

1. Push this folder to a GitHub repo (files at the repo root).
2. In Cloudflare: Workers & Pages > Create > Import a repository, pick the repo.
3. Settings:
   - Build command: `npm run build`
   - Deploy command (Workers): `npx wrangler deploy`  (uses `wrangler.jsonc`, serves `dist`)
   - If you choose Pages instead: build command `npm run build`, output directory `dist`, and delete `wrangler.jsonc`.
4. Every push to `main` redeploys automatically.
