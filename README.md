# Mondbahn

Static website for Mondbahn, a design, spatial and research studio in Nagpur.
No build step. Plain HTML, CSS and JS.

## Files
- `index.html` single page, EN and DE in the same file (`lang` spans)
- `assets/style.css` tokens at the top (palette from the kaushambimate.com brand)
- `assets/app.js` language, theme, countdown, copy email, sketch pad
- `assets/mark.svg`, `favicon.svg` the logo mark

## Things to set
- Contact email: `index.html`, search `contact@mondbahn.in` (two places)
- Countdown target: `data-target` on `#count`
- Domain: add canonical and Open Graph tags once the domain is known

## Deploy
Any static host. On Cloudflare Pages use no build command and `/` as the output directory.

Studio photos are internal and are not part of this repository.
