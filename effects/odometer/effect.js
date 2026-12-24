/* Rolling Odometer — digit reels spin into place when the stats enter view. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-od]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var grid = root.querySelector('[data-od-grid]');
    var values = Array.prototype.slice.call(root.querySelectorAll('[data-odometer]'));
    var replay = root.querySelector('[data-od-replay]');
    if (!grid || !values.length) return;

    var reels = [];
    var raf = 0;
    var lastTime = 0;
    var elapsed = 0;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var started = false;
    var finished = false;

    function clamp(value) {
      return Math.min(1, Math.max(0, value));
    }

    values.forEach(function (el, statIndex) {
      var raw = parseInt(el.getAttribute('data-odometer'), 10);
      if (isNaN(raw) || raw < 0) raw = 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var prefix = el.getAttribute('data-prefix') || '';
      var digits = String(raw).split('');

      el.textContent = '';
      el.setAttribute('role', 'img');

      if (prefix) {
        var pre = document.createElement('span');
        pre.className = 'fx-od__suffix';
        pre.textContent = prefix;
        el.appendChild(pre);
      }

      var wrap = document.createElement('span');
      wrap.className = 'fx-od__digits';
      wrap.setAttribute('aria-hidden', 'true');
      el.appendChild(wrap);

      digits.forEach(function (digitChar, digitIndex) {
        var place = digits.length - 1 - digitIndex;
        var finalDigit = parseInt(digitChar, 10);
        var spins = Math.max(1, 4 - place);
        var finalPos = spins * 10 + finalDigit;

        var windowEl = document.createElement('span');
        windowEl.className = 'fx-od__digit';
        var reel = document.createElement('span');
        reel.className = 'fx-od__reel';

        for (var n = 0; n <= finalPos + 9; n += 1) {
          var cell = document.createElement('span');
          cell.textContent = String(n % 10);
          reel.appendChild(cell);
        }

        windowEl.appendChild(reel);
        wrap.appendChild(windowEl);

        reels.push({
          el: reel,
          finalPos: finalPos,
          delay: statIndex * 140 + place * 35,
          duration: 1650 + statIndex * 130 + place * 55
        });
      });

      if (suffix) {
        var suf = document.createElement('span');
        suf.className = 'fx-od__suffix';
        suf.textContent = suffix;
        suf.setAttribute('aria-hidden', 'true');
        el.appendChild(suf);
      }
    });

    function paintAll(progressForReel) {
      reels.forEach(function (reel) {
        var p = clamp(progressForReel(reel));
        var eased = 1 - Math.pow(1 - p, 3);
        var pos = eased * reel.finalPos;
        reel.el.style.transform = 'translate3d(0,' + (-pos).toFixed(3) + 'em,0)';
      });
    }

    function setFinal() {
      reels.forEach(function (reel) {
        reel.el.style.transform = 'translate3d(0,' + (-reel.finalPos).toFixed(3) + 'em,0)';
      });
      finished = true;
    }

    function startLoop() {
      if (reduced || !started || !inView || document.hidden || !frameVisible || raf || finished) return;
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
      if (reduced || !started || !inView || document.hidden || !frameVisible || finished) return;

      if (!lastTime) lastTime = now;
      var delta = Math.min(100, now - lastTime);
      lastTime = now;
      elapsed += delta;

      var maxEnd = 0;
      reels.forEach(function (reel) {
        maxEnd = Math.max(maxEnd, reel.delay + reel.duration);
      });

      paintAll(function (reel) {
        return (elapsed - reel.delay) / reel.duration;
      });

      if (elapsed >= maxEnd) {
        setFinal();
        return;
      }

      raf = window.requestAnimationFrame(frame);
    }

    function play() {
      stopLoop();
      elapsed = 0;
      finished = false;
      started = true;
      if (reduced) {
        setFinal();
        return;
      }
      paintAll(function () { return 0; });
      if (inView) startLoop();
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stopLoop();
        setFinal();
      } else if (started) {
        play();
      }
    }

    if (replay) {
      replay.addEventListener('click', play);
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) {
            if (!started) play();
            else startLoop();
          } else {
            stopLoop();
          }
        });
      }, { rootMargin: '30px 0px', threshold: 0.35 });
      observer.observe(grid);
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

    reduced = !!(motionQuery && motionQuery.matches);
    if (reduced) {
      setFinal();
    } else {
      play();
    }
  });
})();
