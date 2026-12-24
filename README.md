# cmoore.dev

My portfolio: one page that links to my projects. Live at [cmoore.dev](https://cmoore.dev).

## Run it

```sh
npm install
npm run dev
```

## Change it

- **Projects:** edit `src/projects.ts`. Every project on the page comes from that file.
- **Name, intro and links at the top:** edit `src/components/Header.tsx`.
- **Colors, spacing and type:** edit `src/styles.css`.

A featured project needs its image in two widths, 1280px and 2560px, saved as WebP in `src/images`.

If the featured projects change, also update the page description and link preview text in `index.html`, and the preview image in `public/preview.jpg` (1200 × 630).

## Deploy it

```sh
npm run deploy
```

This builds the page and publishes it to Cloudflare Workers, using the settings in `wrangler.toml`.
