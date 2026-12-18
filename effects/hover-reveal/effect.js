/* Hover Reveal — adds a tap/click hold for touch screens. Hover and keyboard focus work from CSS alone. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-hr]'));

  roots.forEach(function (root) {
    var card = root.querySelector('.fx-hr__card');
    if (!card) return;

    function setRevealed(on) {
      card.classList.toggle('is-revealed', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    card.addEventListener('click', function () {
      setRevealed(!card.classList.contains('is-revealed'));
    });

    card.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && card.classList.contains('is-revealed')) {
        event.preventDefault();
        setRevealed(false);
      }
    });
  });
})();
