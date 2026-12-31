// Original AIdex characters: a round body with short pointed ears, a belly, and little arms and feet. Not sprites or art from any game.
(function (root) {
  const HATS = {
    fiesta: '<path d="M50 2 35 33q15 6 30 0z" fill="#e23d4b"/><circle cx="47" cy="20" r="3" fill="#ffe08a"/><circle cx="53" cy="28" r="3" fill="#ffe08a"/><circle cx="50" cy="4" r="4.500" fill="#fff"/>',
    copa: '<path d="M36 6h28v24H36z" fill="#6b3fa0"/><path d="M36 22h28v7H36z" fill="#ffc94d"/><rect x="26" y="28" width="48" height="7" rx="3.500" fill="#6b3fa0"/>',
    bruja: '<path d="M58 0Q40 8 34 30h34Q62 14 58 0z" fill="#35506b"/><path d="M34 24h33l1 7H33z" fill="#8ee0c0"/><ellipse cx="50" cy="32" rx="31" ry="6" fill="#35506b"/>'
  };
  function creature({ hat, shiny }) {
    const [body, limbs, belly] = shiny ? ['#2fb47c', '#1c7f56', '#c2f2d6'] : ['#ffe066', '#dba520', '#fff6cf'];
    return `<path d="M23 42 25 21 43 31zM77 42 75 21 57 31z" fill="${limbs}" stroke="${limbs}" stroke-width="6" stroke-linejoin="round"/><path d="M23 62 14 74M77 62l9 12" stroke="${limbs}" stroke-width="9" stroke-linecap="round"/><ellipse cx="37" cy="87" rx="10" ry="6.500" fill="${limbs}"/><ellipse cx="63" cy="87" rx="10" ry="6.500" fill="${limbs}"/><circle cx="50" cy="57" r="31" fill="${body}"/><ellipse cx="50" cy="78" rx="16" ry="9" fill="${belly}"/><ellipse cx="38" cy="51" rx="4" ry="5.500" fill="#1c1410"/><ellipse cx="62" cy="51" rx="4" ry="5.500" fill="#1c1410"/><circle cx="39.500" cy="49" r="1.500" fill="#fff"/><circle cx="63.500" cy="49" r="1.500" fill="#fff"/><path d="M47.500 55.500h5L50 58z" fill="#1c1410" stroke="#1c1410" stroke-width="2" stroke-linejoin="round"/><path d="M45 62q5 5 10 0" fill="none" stroke="#1c1410" stroke-width="2.500" stroke-linecap="round"/>${HATS[hat] || ''}`;
  }
  const api = { creature };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Creatures = api;
})(typeof self !== 'undefined' ? self : this);
