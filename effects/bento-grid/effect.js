(function () {
  'use strict';

  var tiles = Array.prototype.slice.call(document.querySelectorAll('[data-fx-bg] .fx-bg__tile'));

  tiles.forEach(function (tile, index) {
    function toggle(event) {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      if (event.type === 'keydown') event.preventDefault();
      var wasOpen = tile.classList.contains('is-open');
      tiles.forEach(function (item) { item.classList.remove('is-open'); });
      if (!wasOpen) tile.classList.add('is-open');
      if (tiles.indexOf(tile) === index && event.type === 'keydown') {
        /* Keep focus on the tile for keyboard users. */
        tile.focus();
      }
    }
    tile.addEventListener('click', toggle);
    tile.addEventListener('keydown', toggle);
  });
})();
