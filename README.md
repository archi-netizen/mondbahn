# Mondbahn

Static website for Mondbahn, a design, spatial and research studio in Nagpur.
No build step. Plain HTML, CSS and JS.

## Files
- `public/index.html` single page, EN and DE in the same file (`lang` spans)
- `public/assets/style.css` tokens at the top (palette from the kaushambimate.com brand)
- `public/assets/app.js` language, theme, countdown, copy email, sketch pad
- `public/assets/mark.svg`, `favicon.svg` the logo mark

## Things to set
- Contact email: `public/index.html`, search `contact@mondbahn.in` (two places)
- Countdown target: `data-target` on `#count`
- Domain: add canonical and Open Graph tags once the domain is known

## Deploy
Cloudflare Workers static assets. `wrangler.jsonc` serves the `public` folder. No build command. Deploy command: `npx wrangler deploy`.

Studio photos are internal and are not part of this repository.
