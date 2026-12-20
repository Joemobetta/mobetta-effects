(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-cgt]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var pointerFine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;
  if ((motionQuery && motionQuery.matches) || !pointerFine) return;

  var palette = ['199, 248, 90', '255, 181, 120', '155, 216, 255'];

  roots.forEach(function (root) {
    var canvas = root.querySelector('[data-cgt-canvas]');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var width = 1;
    var height = 1;
    var dpr = 1;
    var particles = [];
    var visible = true;
    var pointerActive = false;
    var rafId = 0;
    var lastTime = 0;
    var core = { x: 0, y: 0, tx: 0, ty: 0, alpha: 0, ready: false };
    var maxParticles = 130;

    function resize() {
      var rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!core.ready) {
        core.x = width * 0.68;
        core.y = height * 0.42;
        core.tx = core.x;
        core.ty = core.y;
        core.ready = true;
      }
    }

    function spawn(x, y, amount) {
      for (var i = 0; i < amount; i += 1) {
        var life = 420 + Math.random() * 520;
        particles.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12 - 0.02,
          size: 10 + Math.random() * 24,
          life: life,
          maxLife: life,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
      if (particles.length > maxParticles) particles.splice(0, particles.length - maxParticles);
    }

    function parsePoint(event) {
      var rect = root.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
    }

    root.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var point = parsePoint(event);
      pointerActive = true;
      core.tx = point.x;
      core.ty = point.y;
      if (!core.ready) {
        core.x = point.x;
        core.y = point.y;
        core.ready = true;
      }
      spawn(point.x, point.y, 2);
      if (!rafId && visible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    });

    root.addEventListener('pointerenter', function () { pointerActive = true; });
    root.addEventListener('pointerleave', function () { pointerActive = false; });

    function frame(now) {
      rafId = 0;
      var dt = Math.min(40, Math.max(0, now - lastTime));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      core.x += (core.tx - core.x) * 0.14;
      core.y += (core.ty - core.y) * 0.14;
      core.alpha += ((pointerActive ? 1 : 0) - core.alpha) * 0.09;

      if (core.alpha > 0.01) {
        var glow = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 112);
        glow.addColorStop(0, 'rgba(199, 248, 90, ' + (0.22 * core.alpha).toFixed(3) + ')');
        glow.addColorStop(0.45, 'rgba(155, 216, 255, ' + (0.08 * core.alpha).toFixed(3) + ')');
        glow.addColorStop(1, 'rgba(5, 13, 9, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(core.x, core.y, 112, 0, Math.PI * 2);
        ctx.fill();

        var dot = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 28);
        dot.addColorStop(0, 'rgba(243, 246, 233, ' + (0.38 * core.alpha).toFixed(3) + ')');
        dot.addColorStop(0.5, 'rgba(199, 248, 90, ' + (0.16 * core.alpha).toFixed(3) + ')');
        dot.addColorStop(1, 'rgba(5, 13, 9, 0)');
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(core.x, core.y, 28, 0, Math.PI * 2);
        ctx.fill();
      }

      for (var i = particles.length - 1; i >= 0; i -= 1) {
        var p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy -= 0.000018 * dt;
        var ratio = p.life / p.maxLife;
        var radius = p.size * (0.55 + ratio * 0.65);
        var gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        gradient.addColorStop(0, 'rgba(' + p.color + ', ' + (0.42 * ratio * ratio).toFixed(3) + ')');
        gradient.addColorStop(1, 'rgba(' + p.color + ', 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';

      if (visible && (particles.length > 0 || core.alpha > 0.02 || pointerActive)) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    resize();
    window.addEventListener('resize', resize);

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible && !rafId && particles.length) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(frame);
          }
        });
      }, { threshold: 0.05 });
      observer.observe(root);
    }
  });
})();
