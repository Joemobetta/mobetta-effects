(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-gd]'));

  roots.forEach(function (root) {
    var dock = root.querySelector('.fx-gd__dock');
    var pill = root.querySelector('[data-gd-pill]');
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-gd-item]'));
    var screen = root.querySelector('[data-gd-screen]');
    var label = root.querySelector('[data-gd-label]');
    var title = root.querySelector('[data-gd-title]');
    var copy = root.querySelector('[data-gd-copy]');
    if (!dock || !pill || !items.length) return;

    function movePill(item) {
      pill.style.left = item.offsetLeft + 'px';
      pill.style.width = item.offsetWidth + 'px';
    }

    function activate(item) {
      active = item;
      items.forEach(function (button) {
        var active = button === item;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      movePill(item);
      if (label) label.textContent = item.getAttribute('data-label') || '';
      if (title) title.textContent = item.getAttribute('data-title') || '';
      if (copy) copy.textContent = item.getAttribute('data-copy') || '';
      if (screen) {
        screen.classList.remove('is-flash');
        void screen.offsetWidth;
        screen.classList.add('is-flash');
      }
    }

    items.forEach(function (item, index) {
      item.addEventListener('click', function () { activate(item); });
      item.addEventListener('keydown', function (event) {
        var next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % items.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = items.length - 1;
        if (next < 0) return;
        event.preventDefault();
        items[next].focus();
        activate(items[next]);
      });
    });

    var active = root.querySelector('.fx-gd__item.is-active') || items[0];
    activate(active);
    window.addEventListener('resize', function () { movePill(active); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { movePill(active); });
    }
  });
})();
