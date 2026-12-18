/* Staggered Headline — splits one heading into animated words for an even stagger.
   Without JavaScript, the heading stays as plain readable text. */
(function () {
  'use strict';

  var headings = Array.prototype.slice.call(document.querySelectorAll('[data-fx-headline]'));

  headings.forEach(function (heading) {
    if (heading.getAttribute('data-fx-split') === 'true') return;

    var text = (heading.getAttribute('data-fx-headline') || heading.textContent || '').trim();
    if (!text) return;

    var marks = (heading.getAttribute('data-mark') || '')
      .split(',')
      .map(function (item) { return item.trim().toLowerCase().replace(/[^a-z0-9]/g, ''); })
      .filter(Boolean);

    var words = text.split(/\s+/);

    heading.setAttribute('aria-label', text);
    heading.setAttribute('data-fx-split', 'true');
    heading.textContent = '';

    words.forEach(function (word, index) {
      var mask = document.createElement('span');
      mask.className = 'fx-hl__mask';
      mask.setAttribute('aria-hidden', 'true');

      var inner = document.createElement('span');
      inner.className = 'fx-hl__word';
      inner.style.setProperty('--i', String(index));
      inner.textContent = word;

      var bare = word.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (marks.indexOf(bare) !== -1) {
        inner.classList.add('fx-hl__word--mark');
      }

      mask.appendChild(inner);
      heading.appendChild(mask);

      if (index < words.length - 1) {
        heading.appendChild(document.createTextNode(' '));
      }
    });
  });
})();
