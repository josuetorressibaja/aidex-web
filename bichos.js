// Personajes originales de AIdex. No son sprites ni arte de ningún juego.
(function (root) {
  const HATS = {
    fiesta: '<path d="M50 2 35 33q15 6 30 0z" fill="#e23d4b"/><path d="M50 2 57 34q5 0 8-1z" fill="#b32636"/><circle cx="47" cy="20" r="3" fill="#ffe08a"/><circle cx="53" cy="28" r="3" fill="#ffe08a"/><circle cx="50" cy="4" r="4.500" fill="#fff"/>',
    copa: '<path d="M36 6h28v24H36z" fill="#6b3fa0"/><path d="M56 6h8v24h-8z" fill="#50297f"/><path d="M36 22h28v7H36z" fill="#ffc94d"/><rect x="26" y="28" width="48" height="7" rx="3.500" fill="#6b3fa0"/>',
    bruja: '<path d="M58 0Q40 8 34 30h34Q62 14 58 0z" fill="#35506b"/><path d="M58 0q-2 14 2 30h8Q62 14 58 0z" fill="#223a52"/><path d="M34 24h33l1 7H33z" fill="#8ee0c0"/><ellipse cx="50" cy="32" rx="31" ry="6" fill="#35506b"/>'
  };
  let n = 0;
  function bicho({ hat, shiny }) {
    const id = 'b' + ++n, [base, dark, light] = shiny ? ['#58b7d8', '#2f86ab', '#a9e4f5'] : ['#ffb02e', '#e8811a', '#ffe08a'];
    return `<clipPath id="${id}"><path d="M50 14c6 12 20 14 27 28 12 24 1 48-27 48S11 66 23 42c4-8 10-8 13-16 6 4 7 8 8 12 6-6 8-14 6-24z"/></clipPath><g clip-path="url(#${id})"><path fill="${base}" d="M0 0h100v100H0z"/><path fill="${dark}" d="M66 0c14 40 6 72-30 92h64V0z"/><ellipse cx="46" cy="76" rx="19" ry="17" fill="${light}"/></g><ellipse cx="38" cy="54" rx="4" ry="5.500" fill="#1c1410"/><ellipse cx="60" cy="54" rx="4" ry="5.500" fill="#1c1410"/><circle cx="39.500" cy="52" r="1.500" fill="#fff"/><circle cx="61.500" cy="52" r="1.500" fill="#fff"/><path d="M44 62q5 5 10 0" fill="none" stroke="#1c1410" stroke-width="2.500" stroke-linecap="round"/>${HATS[hat] || ''}`;
  }
  root.Bichos = { bicho };
})(self);
