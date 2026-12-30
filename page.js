{
  const { bicho } = Bichos, $ = id => document.getElementById(id), T = TEXTS[document.documentElement.lang] || TEXTS.es;
  // La caja desbordada de la portada: x, y, tamaño, sombrero, variocolor.
  const pile = [[150, 70, 120], [300, 62, 118, 'copa'], [225, 5, 122, 'fiesta'], [70, 130, 128, 'bruja'], [375, 128, 126, '', 1], [180, 130, 138], [282, 136, 134, 'fiesta'], [30, 205, 130], [130, 208, 140, 'copa'], [238, 214, 140], [345, 210, 136, 'bruja'], [430, 222, 116]];
  $('pile').innerHTML = '<ellipse cx="285" cy="452" rx="262" ry="15" fill="var(--shade)"/><path fill="var(--boxin)" d="M40 270h490v60H40z"/>' + pile.map(([x, y, s, hat, shiny]) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100" overflow="visible">${bicho({ hat, shiny })}</svg>`).join('')
    + '<path fill="var(--box)" d="M40 312h490l-22 138H62z"/><path fill="var(--boxdark)" d="M400 312h130l-22 138H386z"/><path fill="var(--boxlight)" d="M28 300h514v26H28z"/><circle cx="222" cy="388" r="33" fill="var(--boxlight)"/><path d="m207 388 11 12 20-24" fill="none" stroke="var(--boxdark)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';

  const list = [
    { cp: 2981, iv: [15, 15, 15], star: true }, { cp: 2494, iv: [14, 13, 15] }, { cp: 1647, iv: [10, 12, 9] }, { cp: 2010, iv: [12, 14, 13], hat: 'fiesta' },
    { cp: 1478, iv: [9, 12, 10], hat: 'fiesta' }, { cp: 893, iv: [6, 8, 11], hat: 'copa' }, { cp: 1190, iv: [5, 9, 7], shiny: true }, { cp: 1251, iv: [13, 10, 12], shiny: true },
    { cp: 1034, iv: [11, 15, 15], scene: true }, { cp: 640, iv: [3, 5, 8], star: true }, { cp: 1743, iv: [12, 10, 14], hat: 'bruja', doubt: 'maybeShiny' }, { cp: 720, iv: [4, 11, 6], scene: true }
  ];
  function draw() {
    const r = Decide.decide(list, { star: $('r-star').checked, shiny: $('r-shiny').checked, scene: $('r-scene').checked }).map(b => ({ ...b, why: typeof T[b.why] === 'function' ? T[b.why](b.n) : T[b.why] }));
    $('board').innerHTML = ['keep', 'review', 'transfer'].map(k => { const g = r.map((b, i) => ({ ...b, i })).filter(b => b.verdict === k).sort((a, b) => b.pct - a.pct);
      return `<div class="col ${k}"><h3>${T[k]} <span>${g.length}</span></h3><div class="cards">${g.map(b => `<button data-i="${b.i}" aria-pressed="${!!b.star}" aria-label="${T.label(b.cp, b.pct, b.why, b.star)}"><span class="tile${b.scene ? ' scene' : ''}"><svg viewBox="-4 -6 108 104" aria-hidden="true">${bicho(b)}</svg><i>${b.star ? '★' : '☆'}</i></span><b>${T.pct(b.pct)}</b><small>${b.why}</small></button>`).join('') || `<p>${T.none}</p>`}</div></div>`; }).join('');
  }
  $('rules').onchange = draw;
  $('board').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = b.dataset.i; list[i].star = !list[i].star; draw(); $('board').querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); };
  draw();

  const read = [['Pikachu', 97, 97], ['Raichu', 18, 19], ['Charizard', 11, 13], ['Blastoise', 6, 7], ['Venusaur', 5, 6]];
  $('bars').innerHTML = read.map(([n, a, b]) => `<div class="bar"><span>${n}</span><div><i style="width:${a / b * 100}%"></i></div><b>${T.score(a, b)}</b></div>`).join('');
}
