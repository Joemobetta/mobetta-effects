/* Blob Reveal — morphing SVG blob mask and a draggable before/after window. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-br]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root, rootIndex) {
    var frame = root.querySelector('[data-br-frame]');
    var before = root.querySelector('[data-br-before]');
    var after = root.querySelector('[data-br-after]');
    var blob = root.querySelector('[data-br-blob]');
    var clipPath = root.querySelector('clipPath');
    var hint = root.querySelector('[data-br-hint]');
    if (!frame || !before || !after || !blob || !clipPath) return;

    var art = before.querySelector('.fx-br__art');
    if (!art) return;

    var clipId = 'fx-br-clip-' + rootIndex;
    clipPath.setAttribute('id', clipId);
    after.innerHTML = art.outerHTML;
    after.style.clipPath = 'url(#' + clipId + ')';
    after.style.webkitClipPath = 'url(#' + clipId + ')';
    root.classList.add('is-ready');

    var points = 10;
    var raf = 0;
    var lastTime = 0;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var bound = false;
    var dragging = false;
    var lastInput = -5000;
    var current = { x: 54, y: 50 };
    var target = { x: 54, y: 50 };
    var centerX = 0.56;
    var centerY = 0.5;
    var radius = 0.3;
    var aspect = 1;

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function measure() {
      var rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      aspect = rect.width / rect.height;
      radius = 0.31;
      centerX = rect.width * 0.5;
      centerY = rect.height * 0.5;
      var previousX = current.x;
      var previousY = current.y;
      current.x = target.x = clamp(previousX || 54, 14, 86);
      current.y = target.y = clamp(previousY || 50, 16, 84);
    }

    function buildPath(time) {
      var width = frame.clientWidth || 1;
      var height = frame.clientHeight || 1;
      var rx = radius * Math.min(width, height);
      var ry = rx;
      var cx = (current.x / 100) * width;
      var cy = (current.y / 100) * height;
      var pts = [];

      for (var i = 0; i < points; i += 1) {
        var angle = (i / points) * Math.PI * 2 - Math.PI / 2;
        var wobble = 1 + 0.13 * Math.sin(angle * 3 + time * 1.05) + 0.08 * Math.sin(angle * 5 - time * 0.72) + 0.045 * Math.sin(angle * 2 + time * 0.4);
        pts.push({
          x: (cx + Math.cos(angle) * rx * wobble) / width,
          y: (cy + Math.sin(angle) * ry * wobble) / height
        });
      }

      function pt(index) {
        return pts[(index + points) % points];
      }

      var d = 'M ' + pt(0).x.toFixed(4) + ' ' + pt(0).y.toFixed(4);
      for (var k = 0; k < points; k += 1) {
        var p0 = pt(k - 1);
        var p1 = pt(k);
        var p2 = pt(k + 1);
        var p3 = pt(k + 2);
        var c1x = p1.x + (p2.x - p0.x) / 6;
        var c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p3.x - p1.x) / 6;
        var c2y = p2.y - (p3.y - p1.y) / 6;
        d += ' C ' + c1x.toFixed(4) + ' ' + c1y.toFixed(4) + ' ' + c2x.toFixed(4) + ' ' + c2y.toFixed(4) + ' ' + p2.x.toFixed(4) + ' ' + p2.y.toFixed(4);
      }
      d += ' Z';
      blob.setAttribute('d', d);
    }

    function frameStep(now) {
      raf = 0;
      if (reduced || !inView || document.hidden || !frameVisible) return;

      if (!lastTime) lastTime = now;
      var time = now * 0.001;
      var idle = dragging || (now - lastInput) < 1600;
      if (!idle) {
        target.x = 54 + Math.sin(time * 0.42) * 14;
        target.y = 50 + Math.cos(time * 0.34) * 8;
      }
      current.x += (target.x - current.x) * 0.09;
      current.y += (target.y - current.y) * 0.09;
      buildPath(time);
      raf = window.requestAnimationFrame(frameStep);
    }

    function start() {
      if (reduced || !inView || document.hidden || !frameVisible || raf) return;
      lastTime = 0;
      raf = window.requestAnimationFrame(frameStep);
    }

    function stop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function setPointer(event) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.x = clamp(((event.clientX - rect.left) / rect.width) * 100, 14, 86);
      target.y = clamp(((event.clientY - rect.top) / rect.height) * 100, 16, 84);
      lastInput = performance.now();
      if (reduced) {
        current.x = target.x;
        current.y = target.y;
        buildPath(0.5);
      }
    }

    function onPointerDown(event) {
      if (!root.classList.contains('is-ready')) return;
      dragging = true;
      setPointer(event);
    }

    function onPointerMove(event) {
      if (!root.classList.contains('is-ready')) return;
      if (event.pointerType === 'touch' && !dragging) return;
      setPointer(event);
    }

    function onPointerEnd(event) {
      if (event.pointerType === 'mouse') {
        lastInput = performance.now() - 900;
      }
      dragging = false;
    }

    function bind() {
      if (bound) return;
      bound = true;
      frame.addEventListener('pointerdown', onPointerDown);
      frame.addEventListener('pointermove', onPointerMove);
      frame.addEventListener('pointerup', onPointerEnd);
      frame.addEventListener('pointercancel', onPointerEnd);
      window.addEventListener('pointerup', onPointerEnd);
    }

    function unbind() {
      if (!bound) return;
      bound = false;
      frame.removeEventListener('pointerdown', onPointerDown);
      frame.removeEventListener('pointermove', onPointerMove);
      frame.removeEventListener('pointerup', onPointerEnd);
      frame.removeEventListener('pointercancel', onPointerEnd);
      window.removeEventListener('pointerup', onPointerEnd);
    }

    function drawCalm() {
      current.x = 56;
      current.y = 50;
      target.x = 56;
      target.y = 50;
      buildPath(0.7);
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stop();
        unbind();
        dragging = false;
        drawCalm();
        if (hint) hint.textContent = 'Calm view · static before and after';
      } else {
        bind();
        if (hint) hint.textContent = 'Drag the blob · or move your pointer';
        start();
      }
    }

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        measure();
        if (reduced) drawCalm();
        else start();
      }, 120);
    });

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

    measure();
    applyMode();
    buildPath(0.7);
  });
})();
