# Buga Ramen

Website of **Buga Ramen San Sebastián**, a ramen restaurant and izakaya in the centre of San Sebastián (Donostia), Spain. A single page with the menu, the opening hours, the map and the link to order delivery, in Spanish, Basque and English.

**Live site:** https://bugaramensansebastian.pages.dev

[![Home page of the Buga Ramen website](.github/preview.jpg)](https://bugaramensansebastian.pages.dev)

This is client work, made under my own brand, [La Commande](https://la-commande.pages.dev).

## How it is built

Plain HTML, CSS and JavaScript, with no framework and no build step: `index.html`, `css/styles.css` and `js/app.js`.

- **Menu for people and for search engines.** The 75 items on the menu, 62 of them with a price, are also published as structured data (`Restaurant` and `Menu` from schema.org).
- **Light photos.** Each photo is prepared in AVIF and WebP, with a JPEG for older browsers, and in several widths. The browser picks the one it needs through `<picture>`.
- **Private by default.** The fonts are served from the site itself, and there are no analytics or third-party scripts. The only thing that comes from another server is the Google map, which follows Google's own cookie rules. The site itself stores two preferences in the browser: the language and whether the visitor wants animations.
- **Motion.** Animations follow the system's "reduce motion" setting, and a button turns them on or off.

To see it on your computer, serve the folder with any static server, for example `python -m http.server`.

## Credits and license

The code is under the [MIT License](LICENSE). It does not cover:

- the name, the logo, the menu and the photos, which belong to Buga Ramen or to their authors;
- the fonts, Anton and Plus Jakarta Sans, under the [SIL Open Font License 1.1](assets/fonts/OFL.txt);
- the icons, from [Lucide](https://lucide.dev), under the ISC License.
