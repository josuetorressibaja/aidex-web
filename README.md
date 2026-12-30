# AIdex landing page

Explains what AIdex does and lets visitors try its rules on made-up examples. The app is in development and not available to download yet.

- [Spanish](https://josuetorressibaja.github.io/aidex-web/)
- [English](https://josuetorressibaja.github.io/aidex-web/en/)

## Files

- `index.html`, `en/index.html`: the content in each language. Both share the design and scripts.
- `style.css`: responsive design with light and dark themes.
- `texts.js`: demo texts in both languages.
- `decide.js`: a short version of the keep, review and transfer rules.
- `bichos.js`: original SVG characters. The page uses no sprites, screenshots or game art.
- `page.js`: hero, interactive demo and accuracy bars.

There is no build step: just serve the folder. When you change a text, change it in both languages.

`node --test` checks the rules, that no demo text is missing in either language, and that both pages keep the same structure.

Unofficial fan-made tool, not affiliated with the owners of Pokémon or Pokémon GO.
