/* Spotlight Grid — pointer spotlight over a gallery. Pauses when off screen. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sg]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var stage = root.querySelector('[data-sg-stage]');
    var hint = root.querySelector('[data-sg-hint]');
    if (!stage) return;

    var raf = 0;
    var lastTime = 0;
    var lastPointer = -5000;
    var pointerActive = false;
    var attached = false;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var current = { x: 50, y: 50 };
    var target = { x: 50, y: 50 };

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function paint() {
      stage.style.setProperty('--sg-x', current.x.toFixed(2) + '%');
      stage.style.setProperty('--sg-y', current.y.toFixed(2) + '%');
    }

    function frame(now) {
      raf = 0;
      if (reduced || !inView || document.hidden || !frameVisible) return;

      if (!lastTime) lastTime = now;
      var dt = Math.min(2.6, (now - lastTime) / 16.67);
      lastTime = now;
      var seconds = now * 0.001;

      if (!pointerActive || now - lastPointer > 2600) {
        pointerActive = false;
        target.x = 50 + Math.cos(seconds * 0.52 + 0.4) * 24;
        target.y = 50 + Math.sin(seconds * 0.78) * 16;
      }

      var blend = Math.min(1, 0.085 * dt);
      current.x += (target.x - current.x) * blend;
      current.y += (target.y - current.y) * blend;
      paint();
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (reduced || !inView || document.hidden || !frameVisible || raf) return;
      lastTime = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function setPointer(event) {
      if (reduced) return;
      var rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.x = clamp(((event.clientX - rect.left) / rect.width) * 100, 4, 96);
      target.y = clamp(((event.clientY - rect.top) / rect.height) * 100, 4, 96);
      pointerActive = true;
      lastPointer = performance.now();
    }

    function onMove(event) {
      if (event.pointerType === 'touch' && !pointerActive) return;
      setPointer(event);
    }

    function onDown(event) {
      setPointer(event);
    }

    function onUp() {
      if (!pointerActive) return;
      lastPointer = performance.now() - 1700;
    }

    function onLeave(event) {
      if (event.pointerType === 'mouse') {
        pointerActive = false;
        lastPointer = performance.now() - 1700;
      }
    }

    function bind() {
      if (attached) return;
      attached = true;
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerdown', onDown);
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);
      stage.addEventListener('pointerleave', onLeave);
    }

    function unbind() {
      if (!attached) return;
      attached = false;
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('pointerleave', onLeave);
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stop();
        unbind();
        root.classList.add('is-calm');
        current.x = 50;
        current.y = 50;
        paint();
        if (hint) hint.textContent = 'Calm view · full gallery, no spotlight';
      } else {
        root.classList.remove('is-calm');
        bind();
        pointerActive = false;
        lastPointer = performance.now() - 3000;
        if (hint) hint.textContent = 'Move pointer or drag the light';
        start();
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        });
      }, { rootMargin: '60px 0px', threshold: 0.01 }).observe(root);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    window.addEventListener('message', function (event) {
      if (event.source !== window.parent || !event.data || event.data.type !== 'mobetta:visibility') return;
      frameVisible = event.data.visible !== false;
      if (frameVisible) start();
      else stop();
    });

    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMode);
      else if (motionQuery.addListener) motionQuery.addListener(applyMode);
    }

    root.classList.add('is-ready');
    paint();
    applyMode();
  });
})();
