/* Before / After Wipe — pointer, touch and keyboard support in vanilla JavaScript. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-ba]'));

  roots.forEach(function (root) {
    var frame = root.querySelector('.fx-ba__frame');
    if (!frame) return;

    var rawStart = parseFloat(root.style.getPropertyValue('--fx-ba-pos'));
    var position = isFinite(rawStart) ? Math.min(100, Math.max(0, rawStart)) : 50;
    var dragging = false;
    var activePointer = null;

    function render() {
      var rounded = Math.round(position * 10) / 10;
      root.style.setProperty('--fx-ba-pos', rounded + '%');
      frame.setAttribute('aria-valuenow', String(Math.round(rounded)));
      frame.setAttribute('aria-valuetext', Math.round(rounded) + '% after');
      root.classList.toggle('is-before-hidden', rounded <= 4);
      root.classList.toggle('is-after-hidden', rounded >= 96);
    }

    function setPosition(next) {
      position = Math.min(100, Math.max(0, next));
      render();
    }

    function positionFromEvent(event) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width) return position;
      return ((event.clientX - rect.left) / rect.width) * 100;
    }

    frame.addEventListener('pointerdown', function (event) {
      if (event.button !== undefined && event.button !== 0) return;
      dragging = true;
      activePointer = event.pointerId;
      root.classList.add('is-dragging');
      frame.classList.add('is-dragging');
      try {
        frame.setPointerCapture(event.pointerId);
      } catch (error) {
        /* Older browsers may not support pointer capture. */
      }
      frame.focus({ preventScroll: true });
      setPosition(positionFromEvent(event));
    });

    frame.addEventListener('pointermove', function (event) {
      if (!dragging || event.pointerId !== activePointer) return;
      setPosition(positionFromEvent(event));
    });

    function endDrag(event) {
      if (!dragging) return;
      if (event && event.pointerId !== undefined && event.pointerId !== activePointer) return;
      dragging = false;
      activePointer = null;
      root.classList.remove('is-dragging');
      frame.classList.remove('is-dragging');
    }

    frame.addEventListener('pointerup', endDrag);
    frame.addEventListener('pointercancel', endDrag);
    frame.addEventListener('lostpointercapture', endDrag);

    frame.addEventListener('keydown', function (event) {
      var step = event.shiftKey ? 10 : 5;
      var next = null;

      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowDown':
          next = position - step;
          break;
        case 'ArrowRight':
        case 'ArrowUp':
          next = position + step;
          break;
        case 'PageDown':
          next = position - 10;
          break;
        case 'PageUp':
          next = position + 10;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = 100;
          break;
        default:
          return;
      }

      event.preventDefault();
      setPosition(next);
    });

    render();
  });
})();
