(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-st]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = motionQuery && motionQuery.matches;

  roots.forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('.fx-st__tab'));
    var indicator = root.querySelector('[data-st-indicator]');
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('data-st-target'));
    });
    if (!tabs.length || tabs.some(function (tab, i) { return !panels[i]; })) return;

    var activeIndex = 0;
    var ticking = false;

    function placeIndicator(tab) {
      if (!indicator || !tab) return;
      indicator.style.left = tab.offsetLeft + 'px';
      indicator.style.width = tab.offsetWidth + 'px';
    }

    function setActive(index, focusTab) {
      activeIndex = Math.max(0, Math.min(tabs.length - 1, index));
      tabs.forEach(function (tab, i) {
        var active = i === activeIndex;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
      });
      placeIndicator(tabs[activeIndex]);
      if (focusTab) tabs[activeIndex].focus();
    }

    function goTo(index, focusTab) {
      var panel = panels[index];
      if (!panel) return;
      setActive(index, focusTab);
      var bar = root.querySelector('.fx-st__bar');
      var offset = (bar ? bar.offsetHeight : 48) + 28;
      var top = panel.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { goTo(index); });
      tab.addEventListener('keydown', function (event) {
        var next = -1;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next < 0) return;
        event.preventDefault();
        goTo(next, true);
      });
    });

    function syncFromScroll() {
      ticking = false;
      var focusLine = window.innerHeight * 0.44;
      var best = 0;
      var bestDistance = Infinity;
      panels.forEach(function (panel, index) {
        var rect = panel.getBoundingClientRect();
        var contains = rect.top <= focusLine && rect.bottom >= focusLine;
        if (contains) {
          best = index;
          bestDistance = 0;
          return;
        }
        var center = rect.top + rect.height / 2;
        var distance = Math.abs(center - focusLine);
        if (bestDistance !== 0 && distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      if (best !== activeIndex) setActive(best);
    }

    function requestSync() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncFromScroll);
    }

    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', function () {
      placeIndicator(tabs[activeIndex]);
      requestSync();
    });

    setActive(0);
    requestSync();
  });
})();
