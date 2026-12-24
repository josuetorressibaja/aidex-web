const test = require('node:test'), assert = require('node:assert'), { decide } = require('./decide.js');
const on = { star: true, shiny: true, scene: true }, off = {}, v = (l, r) => decide(l, r).map(x => x.verdict);
test('conserva el mejor de cada grupo', () => assert.deepEqual(v([{ iv: [15, 14, 13] }, { iv: [10, 10, 10] }, { iv: [1, 1, 1], hat: 'copa' }], off), ['keep', 'transfer', 'keep']));
test('un empate conserva a los dos', () => assert.deepEqual(v([{ iv: [15, 14, 13] }, { iv: [13, 14, 15] }], off), ['keep', 'keep']));
test('favorito y perfecto se conservan', () => { const l = [{ iv: [15, 15, 15] }, { iv: [1, 1, 1], star: true }]; assert.deepEqual(v(l, on), ['keep', 'keep']); assert.deepEqual(v(l, off), ['keep', 'transfer']); });
test('una duda va a revisar y no descarta a otros', () => assert.deepEqual(v([{ iv: [15, 15, 14], doubt: 'x' }, { iv: [1, 1, 1] }], on), ['review', 'keep']));
