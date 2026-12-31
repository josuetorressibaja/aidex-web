# AIdex landing page

Explains what AIdex does and lets visitors try its rules on made-up examples. The app is in development and not available to download yet.

- [English](https://josuetorressibaja.github.io/aidex-web/)
- [Spanish](https://josuetorressibaja.github.io/aidex-web/es/)

## Files

- `index.html`, `es/index.html`: the content in English and Spanish. Both share the design and scripts.
- `en/index.html`: redirects the earlier English address to the main page.
- `style.css`: responsive design with light and dark themes, styled as a mint guide with storage boxes.
- `texts.js`: demo texts in both languages.
- `decide.js`: a short version of the keep, review and transfer rules.
- `creatures.js`: original SVG characters. The page uses no sprites, screenshots or game art.
- `page.js`: hero, interactive demo and accuracy bars.

There is no build step: just serve the folder. When you change a text, change it in both languages.

`node --test` checks the rules, that no demo text is missing in either language, and that both pages keep the same structure.

Unofficial fan-made tool, not affiliated with the owners of Pokémon or Pokémon GO.
