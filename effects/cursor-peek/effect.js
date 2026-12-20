(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-pk]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var stage = root.querySelector('[data-pk-stage]');
    var preview = root.querySelector('[data-pk-preview]');
    var rows = Array.prototype.slice.call(root.querySelectorAll('[data-pk-row]'));
    var thumbs = Array.prototype.slice.call(root.querySelectorAll('.fx-pk__thumb'));
    if (!stage || !preview || !rows.length) return;

    var active = -1;

    function positionAt(clientX, clientY) {
      var stageRect = stage.getBoundingClientRect();
      var w = preview.offsetWidth || 170;
      var h = preview.offsetHeight || 128;
      var pad = 56;
      var x = clientX - stageRect.left + 18;
      var y = clientY - stageRect.top - h / 2;
      x = Math.max(6, Math.min(Math.max(6, stageRect.width - w - 6), x));
      y = Math.max(6, Math.min(Math.max(6, stageRect.height - h - 6), y));
      var rotate = (motionQuery && motionQuery.matches) ? 0 : ((x / Math.max(1, stageRect.width)) - 0.5) * 8;
      preview.style.setProperty('--px', x.toFixed(1) + 'px');
      preview.style.setProperty('--py', y.toFixed(1) + 'px');
      preview.style.setProperty('--r', rotate.toFixed(2) + 'deg');
      return pad;
    }

    function show(index) {
      active = index;
      rows.forEach(function (row, i) { row.classList.toggle('is-active', i === index); });
      thumbs.forEach(function (thumb, i) { thumb.classList.toggle('is-active', i === index); });
      preview.classList.add('is-show');
    }

    function hide() {
      active = -1;
      rows.forEach(function (row) { row.classList.remove('is-active'); });
      preview.classList.remove('is-show');
    }

    function showAtRow(row, index) {
      var rowRect = row.getBoundingClientRect();
      var stageRect = stage.getBoundingClientRect();
      var w = preview.offsetWidth || 170;
      var narrow = window.matchMedia && window.matchMedia('(max-width: 620px)').matches;
      var x = narrow ? Math.max(6, stageRect.width - w - 4) : Math.min(stageRect.width - w - 6, Math.max(stageRect.width * 0.58, 0));
      var y = rowRect.top - stageRect.top + rowRect.height / 2 - (preview.offsetHeight || 128) / 2;
      preview.style.setProperty('--px', x.toFixed(1) + 'px');
      preview.style.setProperty('--py', Math.max(6, y).toFixed(1) + 'px');
      preview.style.setProperty('--r', '0deg');
      show(index);
    }

    rows.forEach(function (row, index) {
      var thumb = Number(row.getAttribute('data-pk-thumb') || index);

      row.addEventListener('pointermove', function (event) {
        if (event.pointerType === 'touch') return;
        if (active !== index) show(thumb);
        positionAt(event.clientX, event.clientY);
      });

      row.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'touch') return;
        show(thumb);
        positionAt(event.clientX, event.clientY);
      });

      row.addEventListener('pointerleave', function () {
        if (document.activeElement !== row) hide();
      });

      row.addEventListener('focus', function () {
        showAtRow(row, thumb);
      });

      row.addEventListener('blur', hide);

      row.addEventListener('click', function () {
        showAtRow(row, thumb);
      });
    });

    stage.addEventListener('pointerleave', function () {
      if (!stage.contains(document.activeElement)) hide();
    });

    window.addEventListener('resize', function () {
      if (active >= 0 && document.activeElement && document.activeElement.matches('[data-pk-row]')) {
        showAtRow(document.activeElement, Number(document.activeElement.getAttribute('data-pk-thumb') || 0));
      }
    });
  });
})();
