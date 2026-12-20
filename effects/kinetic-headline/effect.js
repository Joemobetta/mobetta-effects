(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-kin]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var index = 0;
    root.querySelectorAll('.fx-kin__line').forEach(function (line) {
      var words = (line.textContent || '').trim().split(/\s+/);
      line.textContent = '';
      words.forEach(function (word, wordIndex) {
        var span = document.createElement('span');
        span.className = 'fx-kin__word';
        span.style.setProperty('--i', String(index));
        span.textContent = word;
        line.appendChild(span);
        if (wordIndex < words.length - 1) line.appendChild(document.createTextNode(' '));
        index += 1;
      });
    });

    function play() {
      root.classList.remove('is-in');
      void root.offsetWidth;
      root.classList.add('is-in');
    }

    if (motionQuery && motionQuery.matches) {
      root.classList.add('is-in');
      return;
    }

    var replay = root.querySelector('[data-kin-replay]');
    if (replay) replay.addEventListener('click', play);

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            play();
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(root);
    } else {
      play();
    }
  });
})();
