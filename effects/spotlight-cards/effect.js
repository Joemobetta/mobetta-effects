(function () {
  'use strict';

  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-fx-spc] .fx-spc__card'));

  cards.forEach(function (card) {
    function light(event) {
      var rect = card.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--x', Math.max(0, Math.min(100, x)).toFixed(1) + '%');
      card.style.setProperty('--y', Math.max(0, Math.min(100, y)).toFixed(1) + '%');
      card.style.setProperty('--spot', '1');
    }

    function off() {
      card.style.setProperty('--spot', '0');
    }

    card.addEventListener('pointermove', light);
    card.addEventListener('pointerenter', light);
    card.addEventListener('pointerleave', off);
    card.addEventListener('focus', function () {
      card.style.setProperty('--spot', '1');
      if (!card.matches(':hover')) {
        card.style.setProperty('--x', '50%');
        card.style.setProperty('--y', '28%');
      }
    });
    card.addEventListener('blur', off);
  });
})();
