const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const { es, en } = require('./texts.js'), { decide } = require('./decide.js');
const page = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
test('los dos idiomas tienen los mismos textos', () => { assert.deepEqual(Object.keys(en), Object.keys(es)); for (const k in es) { assert.equal(typeof en[k], typeof es[k], k); assert.ok(en[k] && es[k], k); } });
test('cada motivo de las reglas tiene texto', () => {
  const l = [{ iv: [15, 15, 15] }, { iv: [1, 1, 1], star: true }, { iv: [1, 1, 1], shiny: true }, { iv: [1, 1, 1], scene: true }, { iv: [2, 2, 2] }, { iv: [3, 3, 3], hat: 'copa' }, { iv: [3, 3, 3], hat: 'bruja' }, { iv: [1, 1, 1], hat: 'bruja' }, { iv: [1, 1, 1], doubt: 'maybeShiny' }];
  const why = new Set(decide(l, { star: true, shiny: true, scene: true }).map(b => b.why));
  assert.deepEqual([...why].sort(), ['best', 'maybeShiny', 'only', 'perfect', 'repeated', 'scene', 'shiny', 'star']); for (const w of why) assert.ok(es[w] && en[w], w);
});
test('las dos páginas tienen la misma estructura', () => {
  const tags = f => page(f).replace(/<span class="lang">.*?<\/span>/, '').match(/<\/?[a-z][a-z0-9]*/g); assert.deepEqual(tags('es/index.html'), tags('index.html'));
  for (const f of ['index.html', 'es/index.html']) for (const [, id] of page(f).matchAll(/href="#([^"]+)"/g)) assert.ok(page(f).includes(`id="${id}"`), f + ' #' + id);
});
test('la página en inglés no tiene texto en español', () => assert.deepEqual(page('index.html').replace(/Español|Pokémon/g, '').match(/[áéíóúñ¿¡]|\b(de|los|que|para)\b/gi), null));
test('el enlace anterior /en/ lleva a la página principal', () => assert.match(page('en/index.html'), /http-equiv="refresh" content="0;url=\.\.\/"/));
