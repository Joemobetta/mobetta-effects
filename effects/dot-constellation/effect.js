/* Dot Constellation — canvas particles, nearby links, pointer tug. Pauses off screen. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-dc]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var canvas = root.querySelector('[data-dc-canvas]');
    var hint = root.querySelector('[data-dc-hint]');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var particles = [];
    var width = 0;
    var height = 0;
    var dpr = 1;
    var raf = 0;
    var lastTime = 0;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var attached = false;
    var pointer = { x: 0, y: 0, active: false };

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function resize() {
      var rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      var area = width * height;
      var count = Math.round(clamp(area / 10500, 28, 76));
      particles = [];
      for (var i = 0; i < count; i += 1) {
        var tone = Math.random();
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.1 + Math.random() * 1.7,
          color: tone < 0.68 ? [199, 248, 90] : tone < 0.9 ? [255, 181, 120] : [243, 246, 233],
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(time) {
      var linkDistance = clamp(Math.min(width, height) * 0.34, 96, 155);
      var pointerDistance = clamp(Math.min(width, height) * 0.38, 110, 180);
      ctx.clearRect(0, 0, width, height);

      var i;
      var j;
      for (i = 0; i < particles.length; i += 1) {
        var a = particles[i];
        for (j = i + 1; j < particles.length; j += 1) {
          var b = particles[j];
          var dx = a.x - b.x;
          var dy = a.y - b.y;
          var distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < linkDistance) {
            var alpha = (1 - distance / linkDistance) * 0.38;
            ctx.strokeStyle = 'rgba(' + a.color[0] + ',' + a.color[1] + ',' + a.color[2] + ',' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (pointer.active) {
        for (i = 0; i < particles.length; i += 1) {
          var p = particles[i];
          var pdx = p.x - pointer.x;
          var pdy = p.y - pointer.y;
          var pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < pointerDistance) {
            var palpha = (1 - pdist / pointerDistance) * 0.55;
            ctx.strokeStyle = 'rgba(255, 181, 120,' + palpha.toFixed(3) + ')';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 222, 180, 0.96)';
        ctx.shadowColor = 'rgba(255, 181, 120, 0.9)';
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (i = 0; i < particles.length; i += 1) {
        var dot = particles[i];
        var twinkle = 0.72 + 0.28 * Math.sin(time * 0.0014 + dot.phase);
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + dot.color[0] + ',' + dot.color[1] + ',' + dot.color[2] + ',' + (0.72 * twinkle + 0.2).toFixed(3) + ')';
        ctx.shadowColor = 'rgba(' + dot.color[0] + ',' + dot.color[1] + ',' + dot.color[2] + ',0.7)';
        ctx.shadowBlur = 9;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    function step(dt, pointerDistance) {
      for (var i = 0; i < particles.length; i += 1) {
        var p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (pointer.active) {
          var dx = pointer.x - p.x;
          var dy = pointer.y - p.y;
          var dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < pointerDistance) {
            var pull = (1 - dist / pointerDistance) * 0.018 * dt;
            p.x += dx * pull;
            p.y += dy * pull;
          }
        }

        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        if (p.y < -8) p.y = height + 8;
        if (p.y > height + 8) p.y = -8;
      }
    }

    function frame(now) {
      raf = 0;
      if (reduced || !inView || document.hidden || !frameVisible) return;

      if (!lastTime) lastTime = now;
      var dt = clamp((now - lastTime) / 16.67, 0.2, 2.4);
      lastTime = now;
      step(dt, clamp(Math.min(width, height) * 0.38, 110, 180));
      draw(now);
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

    function onPointerMove(event) {
      if (reduced) return;
      var rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function attachPointer() {
      if (attached) return;
      attached = true;
      root.addEventListener('pointermove', onPointerMove);
      root.addEventListener('pointerdown', onPointerMove);
      root.addEventListener('pointerleave', onPointerLeave);
      root.addEventListener('pointercancel', onPointerLeave);
    }

    function detachPointer() {
      if (!attached) return;
      attached = false;
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerdown', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeEventListener('pointercancel', onPointerLeave);
      pointer.active = false;
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stop();
        detachPointer();
        if (hint) hint.textContent = 'Calm view · a still constellation';
        draw(1200);
      } else {
        attachPointer();
        if (hint) hint.textContent = 'Move pointer to tug the network';
        start();
      }
    }

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        if (reduced) draw(1200);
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

    resize();
    applyMode();
  });
})();
