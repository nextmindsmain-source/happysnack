# Happy Snack

Cinematic scroll-driven website for Happy Snack, a family bakery at 277 Welland Ave, St. Catharines, Ontario.

Built with React, Vite, Tailwind CSS, GSAP, Three.js and React Bits.

## Run it

```bash
npm install
npm run dev
```

## Build it

```bash
npm run build
```

The finished static site is written to `dist`.

## Deploy on Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave empty

## Notes

- Page text and links live in `src/content.js` and `src/sections/`.
- The opening film and the three menu close-ups are AI generated from photos of the bakery's food.
- Phones and reduced-motion visitors get a still image instead of the scroll film.
