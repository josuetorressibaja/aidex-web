// Versión corta de las reglas de AIdex para la demostración: de cada grupo igual se conserva el de mejores IV.
(function (root) {
  const pct = b => Math.round(b.iv.reduce((a, v) => a + v, 0) / 45 * 100);
  const group = b => [b.hat || '', b.shiny ? 'v' : '', b.scene ? 'f' : ''].join('|');
  function decide(list, rules) {
    const best = new Map(), sure = list.filter(b => !b.doubt);
    for (const b of sure) best.set(group(b), Math.max(best.get(group(b)) || 0, pct(b)));
    return list.map(b => {
      const out = (verdict, why) => ({ ...b, pct: pct(b), verdict, why });
      if (b.doubt) return out('review', b.doubt);
      if (pct(b) === 100) return out('keep', 'IV perfectos');
      if (rules.star && b.star) return out('keep', 'Favorito');
      if (rules.shiny && b.shiny) return out('keep', 'Variocolor');
      if (rules.scene && b.scene) return out('keep', 'Fondo especial');
      if (pct(b) === best.get(group(b))) return out('keep', sure.filter(x => group(x) === group(b)).length > 1 ? 'El mejor de su grupo' : 'Único de su grupo');
      return out('transfer', 'Ya tienes uno igual de ' + best.get(group(b)) + ' %');
    });
  }
  const api = { decide, pct };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Decide = api;
})(typeof self !== 'undefined' ? self : this);
