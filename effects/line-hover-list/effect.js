(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-lhl]'));

  roots.forEach(function (root) {
    var rows = Array.prototype.slice.call(root.querySelectorAll('[data-lhl]'));
    if (!rows.length) return;

    rows.forEach(function (row) {
      row.addEventListener('click', function (event) {
        if (row.getAttribute('href') === '#fx-lhl') event.preventDefault();
      });
      row.addEventListener('keydown', function (event) {
        var index = rows.indexOf(row);
        var next = -1;
        if (event.key === 'ArrowDown') next = (index + 1) % rows.length;
        else if (event.key === 'ArrowUp') next = (index - 1 + rows.length) % rows.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = rows.length - 1;
        if (next < 0) return;
        event.preventDefault();
        rows[next].focus();
      });
    });
  });
})();
