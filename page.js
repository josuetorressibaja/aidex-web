{
  const { creature } = Creatures, $ = id => document.getElementById(id), T = TEXTS[document.documentElement.lang] || TEXTS.en;
  // The hero box: twenty near-twins in a grid, with a name plate, arrows and a pointing hand. Each entry is a hat, or * for a shiny one.
  const pile = ['', 'fiesta', '', '', 'bruja', '', '', 'copa', '', '', 'fiesta', '', '', '*', '', 'copa', '', 'bruja', '', 'fiesta'], hand = 13;
  const at = i => [48 + i % 5 * 94, 112 + Math.floor(i / 5) * 84];
  $('pile').innerHTML = `<defs><pattern id="lawn" width="28" height="16" patternUnits="userSpaceOnUse"><path fill="var(--lawn)" d="M0 0h28v16H0z"/><path fill="var(--lawn2)" d="M0 16 7 6l7 10zM14 8l7-8 7 8z"/></pattern></defs>
    <rect x="22" y="84" width="516" height="376" rx="18" fill="var(--bg)" stroke="var(--teal)" stroke-width="5"/><rect x="34" y="96" width="492" height="352" rx="9" fill="url(#lawn)"/>
    <rect x="112" y="14" width="336" height="58" rx="14" fill="var(--bg)" stroke="var(--teal)" stroke-width="5"/><text x="280" y="53" text-anchor="middle" font-size="28" font-weight="900" fill="var(--ink)">${T.box}</text><path fill="var(--teal)" d="M84 24v38L56 43zM476 24v38l28-19z"/>`
    + pile.map((h, i) => { const [x, y] = at(i); return `<ellipse cx="${x + 39}" cy="${y + 73}" rx="27" ry="6" fill="#0b2529" opacity=".18"/><svg x="${x}" y="${y}" width="78" height="78" viewBox="0 0 100 100" overflow="visible">${creature(h === '*' ? { shiny: 1 } : { hat: h })}</svg>`; }).join('')
    + `<g transform="translate(${at(hand)[0] + 26} ${at(hand)[1] - 22}) scale(.95)" fill="#fff" stroke="#17383f" stroke-width="2.500" stroke-linejoin="round"><path d="M8 8 3 16q-1 5 3 5l5-4z"/><rect x="8" y="3" width="26" height="17" rx="6"/><rect x="10" y="12" width="8" height="28" rx="4"/><rect x="18" y="12" width="6" height="12" rx="3"/><rect x="23" y="12" width="6" height="11" rx="3"/><rect x="28" y="11" width="6" height="10" rx="3"/><path d="M11 10h21v4H11z" stroke="none"/></g>`;

  const list = [
    { cp: 2981, iv: [15, 15, 15], star: true }, { cp: 2494, iv: [14, 13, 15] }, { cp: 1647, iv: [10, 12, 9] }, { cp: 2010, iv: [12, 14, 13], hat: 'fiesta' },
    { cp: 1478, iv: [9, 12, 10], hat: 'fiesta' }, { cp: 893, iv: [6, 8, 11], hat: 'copa' }, { cp: 1190, iv: [5, 9, 7], shiny: true }, { cp: 1251, iv: [13, 10, 12], shiny: true },
    { cp: 1034, iv: [11, 15, 15], scene: true }, { cp: 640, iv: [3, 5, 8], star: true }, { cp: 1743, iv: [12, 10, 14], hat: 'bruja', doubt: 'maybeShiny' }, { cp: 720, iv: [4, 11, 6], scene: true }
  ];
  function draw() {
    const r = Decide.decide(list, { star: $('r-star').checked, shiny: $('r-shiny').checked, scene: $('r-scene').checked }).map(b => ({ ...b, why: typeof T[b.why] === 'function' ? T[b.why](b.n) : T[b.why] }));
    $('board').innerHTML = ['keep', 'review', 'transfer'].map(k => { const g = r.map((b, i) => ({ ...b, i })).filter(b => b.verdict === k).sort((a, b) => b.pct - a.pct);
      return `<div class="col ${k}"><h3>${T[k]} <span>${g.length}</span></h3><div class="cards">${g.map(b => `<button data-i="${b.i}" aria-pressed="${!!b.star}" aria-label="${T.label(b.cp, b.pct, b.why, b.star)}"><span class="tile${b.scene ? ' scene' : ''}"><svg viewBox="-4 -6 108 104" aria-hidden="true">${creature(b)}</svg><i>${b.star ? '★' : '☆'}</i></span><b>${T.pct(b.pct)}</b><small>${b.why}</small></button>`).join('') || `<p>${T.none}</p>`}</div></div>`; }).join('');
  }
  $('rules').onchange = draw;
  $('board').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = b.dataset.i; list[i].star = !list[i].star; draw(); $('board').querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); };
  draw();

  const read = [['Pikachu', 97, 97], ['Raichu', 18, 19], ['Charizard', 11, 13], ['Blastoise', 6, 7], ['Venusaur', 5, 6]];
  $('bars').innerHTML = read.map(([n, a, b]) => `<div class="bar"><span>${n}</span><div><i style="width:${a / b * 100}%"></i></div><b>${T.score(a, b)}</b></div>`).join('');
}
