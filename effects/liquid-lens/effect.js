/* Liquid Lens — pointer-driven magnifying lens with an SVG turbulence displacement. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-ll]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var hoverQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;

  roots.forEach(function (root, rootIndex) {
    var frame = root.querySelector('[data-ll-frame]');
    var baseScene = root.querySelector('[data-ll-base] .fx-ll__scene');
    var lens = root.querySelector('[data-ll-lens]');
    var lensArt = root.querySelector('[data-ll-art]');
    var filter = root.querySelector('filter');
    var hint = root.querySelector('[data-ll-hint]');
    if (!frame || !baseScene || !lens || !lensArt) return;

    var filterId = 'fx-ll-warp-' + rootIndex;
    if (filter) filter.setAttribute('id', filterId);
    lensArt.style.filter = 'url(#' + filterId + ')';

    var cloned = baseScene.cloneNode(true);
    cloned.setAttribute('aria-hidden', 'true');
    lensArt.appendChild(cloned);

    var current = { x: 0, y: 0 };
    var target = { x: 0, y: 0 };
    var size = 150;
    var zoom = 1.5;
    var raf = 0;
    var canHover = hoverQuery ? hoverQuery.matches : true;

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function measure() {
      var rect = frame.getBoundingClientRect();
      size = lens.offsetWidth || 150;
      target.x = clamp(target.x || rect.width / 2, size / 2, Math.max(size / 2, rect.width - size / 2));
      target.y = clamp(target.y || rect.height / 2, size / 2, Math.max(size / 2, rect.height - size / 2));
      current.x = target.x;
      current.y = target.y;
      return rect;
    }

    function render() {
      raf = 0;
      var rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var x = current.x;
      var y = current.y;
      var artW = rect.width * zoom;
      var artH = rect.height * zoom;

      lensArt.style.width = artW.toFixed(2) + 'px';
      lensArt.style.height = artH.toFixed(2) + 'px';
      lens.style.transform = 'translate3d(' + (x - size / 2).toFixed(2) + 'px,' + (y - size / 2).toFixed(2) + 'px,0)';
      lensArt.style.transform = 'translate3d(' + (size / 2 - x * zoom).toFixed(2) + 'px,' + (size / 2 - y * zoom).toFixed(2) + 'px,0)';
    }

    function schedule() {
      if (raf) return;
      raf = window.requestAnimationFrame(render);
    }

    function placeAtEvent(event) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      size = lens.offsetWidth || 150;
      target.x = clamp(event.clientX - rect.left, size / 2, Math.max(size / 2, rect.width - size / 2));
      target.y = clamp(event.clientY - rect.top, size / 2, Math.max(size / 2, rect.height - size / 2));
      current.x = target.x;
      current.y = target.y;
      lens.classList.remove('is-away');
      schedule();
    }

    function onMove(event) {
      if (!root.classList.contains('is-ready')) return;
      placeAtEvent(event);
    }

    function onLeave(event) {
      if (!root.classList.contains('is-ready')) return;
      if (event.pointerType === 'mouse' || canHover) {
        lens.classList.add('is-away');
      }
    }

    function onEnter(event) {
      if (!root.classList.contains('is-ready')) return;
      placeAtEvent(event);
    }

    function center(away) {
      var rect = frame.getBoundingClientRect();
      size = lens.offsetWidth || 150;
      target.x = rect.width / 2;
      target.y = rect.height / 2;
      current.x = target.x;
      current.y = target.y;
      lens.classList.toggle('is-away', !!away);
      schedule();
    }

    function enable() {
      root.classList.add('is-ready');
      canHover = hoverQuery ? hoverQuery.matches : true;
      if (hint) {
        hint.textContent = canHover ? 'Move pointer to bend the view' : 'Drag the lens across the yard';
      }
      frame.addEventListener('pointermove', onMove);
      frame.addEventListener('pointerdown', onEnter);
      frame.addEventListener('pointerenter', onEnter);
      frame.addEventListener('pointerleave', onLeave);
      center(canHover);
    }

    function disable() {
      root.classList.remove('is-ready');
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerdown', onEnter);
      frame.removeEventListener('pointerenter', onEnter);
      frame.removeEventListener('pointerleave', onLeave);
      lens.classList.add('is-away');
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      if (hint) hint.textContent = 'Calm view: the finished lawn, no ripple.';
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    window.addEventListener('resize', function () {
      if (!root.classList.contains('is-ready')) return;
      measure();
      schedule();
    });

    if (motionQuery) {
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', applyMotionPreference);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(applyMotionPreference);
      }
    }

    applyMotionPreference();
    if (root.classList.contains('is-ready')) {
      measure();
      schedule();
    }
  });
})();
