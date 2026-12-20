(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sa]'));

  roots.forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('.fx-sa__item'));
    var triggers = items.map(function (item) { return item.querySelector('.fx-sa__trigger'); });
    if (!items.length || triggers.some(function (trigger) { return !trigger; })) return;

    root.classList.add('is-ready');

    function setOpen(targetIndex, focusTrigger) {
      items.forEach(function (item, index) {
        var open = index === targetIndex;
        item.classList.toggle('is-open', open);
        triggers[index].setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      if (focusTrigger && triggers[targetIndex]) triggers[targetIndex].focus();
    }

    var initial = items.findIndex(function (item) { return item.classList.contains('is-open'); });
    setOpen(initial < 0 ? 0 : initial);

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function () {
        var isOpen = items[index].classList.contains('is-open');
        setOpen(isOpen ? -1 : index);
      });

      trigger.addEventListener('keydown', function (event) {
        var next = -1;
        if (event.key === 'ArrowDown') next = (index + 1) % triggers.length;
        else if (event.key === 'ArrowUp') next = (index - 1 + triggers.length) % triggers.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = triggers.length - 1;
        if (next < 0) return;
        event.preventDefault();
        triggers[next].focus();
      });
    });
  });
})();
