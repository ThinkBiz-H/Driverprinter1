# DriverDeck — React + Vite + TypeScript (client-side only)

Pure client-side SPA. No SSR, no Nitro, no Cloudflare Workers, no server code.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static output lands in `dist/`.

## Deploy to cPanel shared hosting

1. Run `npm run build`.
2. Upload the **contents** of `dist/` into `public_html/` (or your subdomain folder).
3. `.htaccess` is included in the build output and rewrites all deep links to
   `index.html`, so routes like `/printers/hp-laserjet-...` work on refresh.

If you deploy into a subfolder, set `base: "/subfolder/"` in `vite.config.ts`
and update `RewriteBase` in `public/.htaccess`.

## Structure

```
src/
  components/site   site header, footer, search, cards, dialogs
  components/ui     shadcn/ui primitives
  data              printers.json catalogue
  hooks             shared hooks
  lib               data helpers, utils, document head helper
  pages             one file per route (was src/routes)
  App.tsx           react-router-dom route table
  main.tsx          client entry
  styles.css        Tailwind v4 design system
```
