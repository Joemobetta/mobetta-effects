/* Scratch & Save — canvas foil with destination-out scratching and an accessible reveal. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sc]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var HINT = 'Scratch the gold foil with your mouse or finger.';
  var REVEALED = 'Offer revealed. Mention code FRESHEDGE when you ask for a quote.';

  roots.forEach(function (root) {
    var card = root.querySelector('[data-sc-card]');
    var canvas = root.querySelector('[data-sc-canvas]');
    var button = root.querySelector('[data-sc-reveal]');
    var hint = root.querySelector('[data-sc-hint]');
    if (!card || !canvas) return;

    var ctx = null;
    try {
      ctx = canvas.getContext('2d', { willReadFrequently: true });
    } catch (error) {
      ctx = null;
    }

    var width = 1;
    var height = 1;
    var dpr = 1;
    var brush = 22;
    var reduced = false;
    var revealed = false;
    var scratching = false;
    var bound = false;
    var lastPoint = null;
    var lastCheck = 0;

    function setHint(text) {
      if (hint) hint.textContent = text;
    }

    function drawFoil() {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      var gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#f8d98f');
      gradient.addColorStop(0.28, '#d99b3c');
      gradient.addColorStop(0.52, '#ffe7ac');
      gradient.addColorStop(0.76, '#c4832a');
      gradient.addColorStop(1, '#f1c469');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.strokeStyle = '#fff6dd';
      ctx.lineWidth = Math.max(8, width * 0.016);
      for (var x = -height; x < width + height; x += 58) {
        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(x + height, 0);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#7a4a12';
      for (var i = 0; i < 70; i += 1) {
        var px = Math.random() * width;
        var py = Math.random() * height;
        var size = 1 + Math.random() * 2.2;
        ctx.fillRect(px, py, size, size);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = '#fff8e6';
      ctx.lineWidth = 1;
      ctx.strokeRect(7, 7, Math.max(0, width - 14), Math.max(0, height - 14));
      ctx.restore();

      ctx.globalCompositeOperation = 'source-over';
    }

    function sizeBoard() {
      if (!ctx) return;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      brush = Math.min(38, Math.max(21, Math.min(width, height) * 0.075));
      lastPoint = null;
      drawFoil();
    }

    function scratchAt(event) {
      if (!ctx || revealed) return;
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var x = (event.clientX - rect.left) * (width / rect.width);
      var y = (event.clientY - rect.top) * (height / rect.height);
      x = Math.min(width, Math.max(0, x));
      y = Math.min(height, Math.max(0, y));

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = brush * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';

      if (lastPoint) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, brush, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      lastPoint = { x: x, y: y };
      checkProgress(false);
    }

    function checkProgress(force) {
      if (!ctx || revealed) return;
      var now = performance.now();
      if (!force && now - lastCheck < 130) return;
      lastCheck = now;

      var data;
      try {
        data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      } catch (error) {
        return;
      }

      var step = Math.max(6, Math.round(Math.min(canvas.width, canvas.height) / 46));
      var clear = 0;
      var total = 0;
      for (var y = 0; y < canvas.height; y += step) {
        for (var x = 0; x < canvas.width; x += step) {
          var alpha = data[(y * canvas.width + x) * 4 + 3];
          total += 1;
          if (alpha < 128) clear += 1;
        }
      }

      if (total && clear / total >= 0.38) {
        reveal();
      }
    }

    function onPointerDown(event) {
      if (reduced || revealed) return;
      scratching = true;
      lastPoint = null;
      root.classList.add('is-scratching');
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (error) {
        /* pointer capture is optional */
      }
      scratchAt(event);
    }

    function onPointerMove(event) {
      if (!scratching || revealed) return;
      scratchAt(event);
    }

    function onPointerUp(event) {
      if (!scratching) return;
      scratching = false;
      lastPoint = null;
      try {
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch (error) {
        /* pointer capture is optional */
      }
      checkProgress(true);
    }

    function bind() {
      if (bound) return;
      bound = true;
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);
    }

    function unbind() {
      if (!bound) return;
      bound = false;
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      scratching = false;
      lastPoint = null;
      unbind();
      root.classList.remove('is-scratching');
      root.classList.add('is-revealed');
      setHint(REVEALED);
    }

    function calmMode() {
      unbind();
      revealed = true;
      scratching = false;
      root.classList.remove('is-ready', 'is-scratching');
      root.classList.add('is-revealed');
      setHint('Calm view · offer revealed. Mention code FRESHEDGE when you ask for a quote.');
    }

    function activeMode() {
      if (!ctx) {
        root.classList.remove('is-ready');
        root.classList.add('is-revealed');
        setHint(REVEALED);
        return;
      }
      unbind();
      revealed = false;
      scratching = false;
      root.classList.remove('is-revealed', 'is-scratching');
      root.classList.add('is-ready');
      setHint(HINT);
      sizeBoard();
      bind();
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) calmMode();
      else activeMode();
    }

    if (button) {
      button.addEventListener('click', function () {
        if (reduced) return;
        reveal();
      });
    }

    var resizeTimer = 0;
    function onResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (reduced || revealed || !root.classList.contains('is-ready')) return;
        sizeBoard();
      }, 120);
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(onResize).observe(card);
    } else {
      window.addEventListener('resize', onResize);
    }

    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMode);
      else if (motionQuery.addListener) motionQuery.addListener(applyMode);
    }

    applyMode();
  });
})();
