// Versión corta de las reglas de AIdex para la demostración: de cada grupo igual se conserva el de mejores IV.
(function (root) {
  const pct = b => Math.round(b.iv.reduce((a, v) => a + v, 0) / 45 * 100);
  const group = b => [b.hat || '', b.shiny ? 'v' : '', b.scene ? 'f' : ''].join('|');
  function decide(list, rules) {
    const best = new Map(), sure = list.filter(b => !b.doubt);
    for (const b of sure) best.set(group(b), Math.max(best.get(group(b)) || 0, pct(b)));
    return list.map(b => {
      const out = (verdict, why, n) => ({ ...b, pct: pct(b), verdict, why, n }); // why: clave de texts.js
      if (b.doubt) return out('review', b.doubt);
      if (pct(b) === 100) return out('keep', 'perfect');
      if (rules.star && b.star) return out('keep', 'star');
      if (rules.shiny && b.shiny) return out('keep', 'shiny');
      if (rules.scene && b.scene) return out('keep', 'scene');
      if (pct(b) === best.get(group(b))) return out('keep', sure.filter(x => group(x) === group(b)).length > 1 ? 'best' : 'only');
      return out('transfer', 'repeated', best.get(group(b)));
    });
  }
  const api = { decide, pct };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Decide = api;
})(typeof self !== 'undefined' ? self : this);
