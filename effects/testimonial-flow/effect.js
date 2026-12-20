(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-tf]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = motionQuery && motionQuery.matches;

  roots.forEach(function (root) {
    var stage = root.querySelector('[data-tf-stage]');
    var track = root.querySelector('[data-tf-track]');
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-tf-slide]'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('[data-tf-dot]'));
    var prev = root.querySelector('[data-tf-prev]');
    var next = root.querySelector('[data-tf-next]');
    if (!stage || !track || !slides.length) return;

    var index = 0;
    var paused = false;
    var timer = null;

    function update(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      track.style.transform = 'translate3d(' + (-index * 100) + '%, 0, 0)';
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { update(i); });
    });
    if (prev) prev.addEventListener('click', function () { update(index - 1); });
    if (next) next.addEventListener('click', function () { update(index + 1); });

    stage.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); update(index - 1); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); update(index + 1); }
      else if (event.key === 'Home') { event.preventDefault(); update(0); }
      else if (event.key === 'End') { event.preventDefault(); update(slides.length - 1); }
    });

    stage.addEventListener('pointerenter', function () { paused = true; });
    stage.addEventListener('pointerleave', function () { paused = false; });
    stage.addEventListener('focusin', function () { paused = true; });
    stage.addEventListener('focusout', function () { paused = false; });

    if (!reduce) {
      timer = window.setInterval(function () {
        if (paused || document.hidden) return;
        update(index + 1);
      }, 5200);
    }

    update(0);
  });
})();
