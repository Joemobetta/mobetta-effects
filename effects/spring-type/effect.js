/* Spring Letters — real spring physics per letter, triggered on view, hover, and replay. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-st]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var title = root.querySelector('[data-st-title]');
    var lines = Array.prototype.slice.call(root.querySelectorAll('.fx-st__line'));
    var replay = root.querySelector('[data-st-replay]');
    if (!title || !lines.length) return;

    var chars = [];
    var raf = 0;
    var lastTime = 0;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var attached = false;

    lines.forEach(function (line, lineIndex) {
      var text = (line.textContent || '').trim();
      var words = text.split(/\s+/);
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');

      words.forEach(function (word, wordIndex) {
        var wordSpan = document.createElement('span');
        wordSpan.className = 'fx-st__word';
        Array.prototype.forEach.call(word, function (letter) {
          var span = document.createElement('span');
          span.className = 'fx-st__char';
          span.textContent = letter;
          wordSpan.appendChild(span);
          chars.push({
            el: span,
            line: lineIndex,
            y: 0,
            v: 0,
            rot: 0,
            rv: 0,
            delay: 0,
            lastKick: 0
          });
        });
        line.appendChild(wordSpan);
        if (wordIndex < words.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });

    function needsMotion() {
      for (var i = 0; i < chars.length; i += 1) {
        var c = chars[i];
        if (c.delay > 0 || Math.abs(c.y) > 0.04 || Math.abs(c.v) > 0.04 || Math.abs(c.rot) > 0.03 || Math.abs(c.rv) > 0.03) {
          return true;
        }
      }
      return false;
    }

    function reset() {
      chars.forEach(function (c) {
        c.y = 0;
        c.v = 0;
        c.rot = 0;
        c.rv = 0;
        c.delay = 0;
        c.el.style.transform = '';
      });
    }

    function startLoop() {
      if (reduced || !inView || document.hidden || !frameVisible || raf || !needsMotion()) return;
      lastTime = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stopLoop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function frame(now) {
      raf = 0;
      if (reduced || !inView || document.hidden || !frameVisible) return;

      if (!lastTime) lastTime = now;
      var dt = Math.min(2.4, (now - lastTime) / 16.67);
      lastTime = now;
      var moving = false;

      chars.forEach(function (c, index) {
        if (c.delay > 0) {
          c.delay -= dt;
          moving = true;
          return;
        }

        c.v += (-c.y * 0.16) * dt;
        c.v *= Math.pow(0.78, dt);
        c.y += c.v * dt;

        c.rv += (-c.rot * 0.13) * dt;
        c.rv *= Math.pow(0.79, dt);
        c.rot += c.rv * dt;

        if (Math.abs(c.y) < 0.035 && Math.abs(c.v) < 0.035 && Math.abs(c.rot) < 0.03 && Math.abs(c.rv) < 0.03) {
          c.y = 0;
          c.v = 0;
          c.rot = 0;
          c.rv = 0;
          c.el.style.transform = '';
        } else {
          c.el.style.transform = 'translate3d(0,' + c.y.toFixed(2) + 'px,0) rotate(' + c.rot.toFixed(2) + 'deg)';
          moving = true;
        }
        if (c.delay > 0) moving = true;
        if (index === chars.length - 1 && !moving) lastTime = 0;
      });

      if (moving) {
        lastTime = now;
        if (!raf) raf = window.requestAnimationFrame(frame);
      } else {
        lastTime = 0;
      }
    }

    function play() {
      if (reduced) {
        stopLoop();
        reset();
        return;
      }
      stopLoop();
      chars.forEach(function (c, index) {
        c.y = 44 + (index % 4) * 6;
        c.v = 0;
        c.rot = (index % 2 === 0 ? -1 : 1) * (1.5 + (index % 3));
        c.rv = 0;
        c.delay = index * 1.8;
        c.el.style.transform = 'translate3d(0,' + c.y.toFixed(2) + 'px,0) rotate(' + c.rot.toFixed(2) + 'deg)';
      });
      startLoop();
    }

    function kick(letter, power, spin) {
      if (reduced) return;
      letter.v -= power;
      letter.rv += spin;
      startLoop();
    }

    function onPointerMove(event) {
      if (reduced) return;
      var now = performance.now();
      for (var i = 0; i < chars.length; i += 1) {
        var c = chars[i];
        if (now - c.lastKick < 170) continue;
        var rect = c.el.getBoundingClientRect();
        if (!rect.width) continue;
        if (event.clientX > rect.left - 2 && event.clientX < rect.right + 2 && event.clientY > rect.top - 5 && event.clientY < rect.bottom + 5) {
          c.lastKick = now;
          kick(c, 7 + Math.random() * 4, (Math.random() - 0.5) * 9);
          break;
        }
      }
    }

    function bindPointer() {
      if (attached) return;
      attached = true;
      title.addEventListener('pointermove', onPointerMove);
    }

    function unbindPointer() {
      if (!attached) return;
      attached = false;
      title.removeEventListener('pointermove', onPointerMove);
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stopLoop();
        unbindPointer();
        reset();
      } else {
        bindPointer();
        startLoop();
      }
    }

    if (replay) {
      replay.addEventListener('click', play);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) startLoop();
          else stopLoop();
        });
      }, { rootMargin: '40px 0px', threshold: 0.2 }).observe(root);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    window.addEventListener('message', function (event) {
      if (event.source !== window.parent || !event.data || event.data.type !== 'mobetta:visibility') return;
      frameVisible = event.data.visible !== false;
      if (frameVisible) startLoop();
      else stopLoop();
    });

    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMode);
      else if (motionQuery.addListener) motionQuery.addListener(applyMode);
    }

    applyMode();
    if (!reduced) play();
  });
})();
