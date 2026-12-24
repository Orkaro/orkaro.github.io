# orkaro.com

The Orkaro launch site. Plain HTML, CSS and JavaScript, with no framework and no dependencies.

- `src/index.html` is the home. `src/pages.mjs` holds every other page, and `src/parts.mjs` the header, the footer and the product cards. Text is written as `<<English|Português>>`, or `_('English', 'Português')` in the `.mjs` files.
- `node build.mjs` writes all pages in both languages, `404.html` and `sitemap.xml`. Run it after any change in `src`, `css` or `js`, and commit the result.
- `updates/` holds the published versions, signed. The release tool writes it; never edit it by hand. While it is missing, the site says "Coming soon". With a version in it, `node build.mjs` also makes the download page and links to it.
- `media/` holds the teaser (AV1, H.264 and a 720p version for phones), its captions and the product recordings.

GitHub Pages serves the `main` branch at https://orkaro.com.

Fonts: Inter and JetBrains Mono, under the SIL Open Font License (see `fonts/`). Product names and logos are trademarks of their owners.
