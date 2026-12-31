// Original AIdex characters: a round body with little arms and feet. Not sprites or art from any game.
(function (root) {
  const HATS = {
    fiesta: '<path d="M50 2 35 33q15 6 30 0z" fill="#e23d4b"/><circle cx="47" cy="20" r="3" fill="#ffe08a"/><circle cx="53" cy="28" r="3" fill="#ffe08a"/><circle cx="50" cy="4" r="4.500" fill="#fff"/>',
    copa: '<path d="M36 6h28v24H36z" fill="#6b3fa0"/><path d="M36 22h28v7H36z" fill="#ffc94d"/><rect x="26" y="28" width="48" height="7" rx="3.500" fill="#6b3fa0"/>',
    bruja: '<path d="M58 0Q40 8 34 30h34Q62 14 58 0z" fill="#35506b"/><path d="M34 24h33l1 7H33z" fill="#8ee0c0"/><ellipse cx="50" cy="32" rx="31" ry="6" fill="#35506b"/>'
  };
  function creature({ hat, shiny }) {
    const [body, limbs] = shiny ? ['#58b7d8', '#2f86ab'] : ['#ffb02e', '#e8811a'];
    return `<path d="M24 62 11 53M76 62l13-9" stroke="${limbs}" stroke-width="9" stroke-linecap="round"/><ellipse cx="37" cy="87" rx="10" ry="6.500" fill="${limbs}"/><ellipse cx="63" cy="87" rx="10" ry="6.500" fill="${limbs}"/><circle cx="50" cy="57" r="31" fill="${body}"/><ellipse cx="39" cy="54" rx="4" ry="5.500" fill="#1c1410"/><ellipse cx="61" cy="54" rx="4" ry="5.500" fill="#1c1410"/><circle cx="40.500" cy="52" r="1.500" fill="#fff"/><circle cx="62.500" cy="52" r="1.500" fill="#fff"/><path d="M45 63q5 5 10 0" fill="none" stroke="#1c1410" stroke-width="2.500" stroke-linecap="round"/>${HATS[hat] || ''}`;
  }
  const api = { creature };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Creatures = api;
})(typeof self !== 'undefined' ? self : this);
