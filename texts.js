// Textos de la demostración en cada idioma. La página elige según el atributo lang de <html>.
(function (root) {
  const TEXTS = {
    es: {
      box: 'Caja 1', keep: 'Conservar', review: 'Revisar', transfer: 'Transferir', none: 'Ninguno con estas reglas.',
      perfect: 'IV perfectos', star: 'Favorito', shiny: 'Variocolor', scene: 'Fondo especial', best: 'El mejor de su grupo', only: 'Único de su grupo',
      maybeShiny: '¿Es variocolor?', repeated: n => `Ya tienes uno igual de ${n} %`, pct: n => `${n} %`, score: (a, b) => `${a} de ${b}`,
      label: (cp, pct, why, on) => `PC ${cp}, IV ${pct} %, ${why}. ${on ? 'Quitar' : 'Poner'} estrella`
    },
    en: {
      box: 'Box 1', keep: 'Keep', review: 'Review', transfer: 'Transfer', none: 'None with these rules.',
      perfect: 'Perfect IVs', star: 'Favorite', shiny: 'Shiny', scene: 'Special background', best: 'Best of its group', only: 'Only one of its group',
      maybeShiny: 'Is it shiny?', repeated: n => `You already have a matching one at ${n}%`, pct: n => `${n}%`, score: (a, b) => `${a} of ${b}`,
      label: (cp, pct, why, on) => `CP ${cp}, IVs ${pct}%, ${why}. ${on ? 'Remove' : 'Add'} star`
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = TEXTS; else root.TEXTS = TEXTS;
})(typeof self !== 'undefined' ? self : this);
