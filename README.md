# orkaro.com

The Orkaro launch site. Plain HTML, CSS and JavaScript, with no framework and no dependencies.

- `src/index.html` is the template for both languages. Text is written as `<<English|Português>>`.
- `node build.mjs` writes `index.html`, `pt/index.html` and `404.html`. Run it after any change in `src`, `css` or `js`, and commit the result.
- `media/` holds the teaser (AV1, H.264 and a 720p version for phones), its captions and the product recordings.

GitHub Pages serves the `main` branch at https://orkaro.com.

Fonts: Inter and JetBrains Mono, under the SIL Open Font License (see `fonts/`). Product names and logos are trademarks of their owners.
