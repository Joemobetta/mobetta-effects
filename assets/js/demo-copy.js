/* MoBetta Effects — full-demo info panel.
   Loads the visible snippet preview and wires the Copy code button on free
   effect demo pages. Does nothing inside gallery iframes (?embed=1). */
(function () {
  'use strict';

  if (document.documentElement.classList.contains('is-embed')) return;

  var button = document.querySelector('[data-copy-demo]');
  if (!button) return;

  var slug = button.getAttribute('data-copy-demo');
  var name = button.getAttribute('data-name') || slug;
  var codeEl = document.querySelector('[data-demo-snippet]');
  var statusEl = document.querySelector('[data-demo-status]');
  var iconEl = button.querySelector('.fx-copy-btn__icon');
  var textEl = button.querySelector('.fx-copy-btn__text');

  var ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2.5"></rect><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"></path></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12.5l4.6 4.6L19.5 6.8"></path></svg>';
  var ICON_ALERT = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 7v6"></path><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>';

  var CLOSE_SCRIPT = '<' + '/script>';
  var snippetPromise = null;

  function setStatus(message) {
    if (statusEl) statusEl.textContent = message || '';
  }

  function fetchText(path) {
    return fetch(path).then(function (response) {
      if (!response.ok) {
        throw new Error('Could not load ' + path + ' (' + response.status + ')');
      }
      return response.text();
    });
  }

  function buildSnippet() {
    if (snippetPromise) return snippetPromise;

    snippetPromise = Promise.all([
      fetchText('snippet.html'),
      fetchText('effect.css'),
      fetchText('effect.js')
    ]).then(function (parts) {
      var lines = [
        '<!-- MoBetta Effects: ' + name + ' -->',
        '<!-- Paste this whole block into the <body> of any HTML page. -->',
        parts[0].trim(),
        '<style>\n/* Page base. Remove this line if your page already has a reset. */\nbody { margin: 0; }\n\n' + parts[1].trim() + '\n</style>'
      ];

      if (parts[2].trim()) {
        lines.push('<script>\n' + parts[2].trim().replace(/<\/script/gi, '<\\/script') + '\n' + CLOSE_SCRIPT);
      }

      return lines.join('\n\n') + '\n';
    });

    snippetPromise.catch(function () {
      snippetPromise = null;
    });
    return snippetPromise;
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();

    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function resetButton() {
    button.classList.remove('is-copied', 'is-error');
    button.removeAttribute('data-busy');
    if (iconEl) iconEl.innerHTML = ICON_COPY;
    if (textEl) textEl.textContent = 'Copy code';
    button.setAttribute('aria-label', 'Copy code for ' + name);
  }

  function handleCopy() {
    if (button.getAttribute('data-busy') === 'true') return;

    button.setAttribute('data-busy', 'true');
    button.classList.remove('is-copied', 'is-error');
    if (iconEl) iconEl.innerHTML = ICON_COPY;
    if (textEl) textEl.textContent = 'Copying…';
    setStatus('');

    buildSnippet()
      .then(function (snippetText) {
        if (codeEl) {
          codeEl.textContent = snippetText;
        }
        return copyText(snippetText);
      })
      .then(function (copied) {
        if (!copied) throw new Error('Clipboard is not available in this browser.');

        button.classList.add('is-copied');
        button.setAttribute('aria-label', 'Copied code for ' + name);
        if (iconEl) iconEl.innerHTML = ICON_CHECK;
        if (textEl) textEl.textContent = 'Copied!';
        setStatus(name + ' code copied. Paste it into your page.');

        window.setTimeout(resetButton, 2400);
      })
      .catch(function () {
        button.classList.add('is-error');
        button.setAttribute('aria-label', 'Copy failed for ' + name);
        if (iconEl) iconEl.innerHTML = ICON_ALERT;
        if (textEl) textEl.textContent = 'Copy failed';
        setStatus('Could not copy the code. Open this page from the live site or a local server, then try again.');

        window.setTimeout(resetButton, 3200);
      });
  }

  button.addEventListener('click', handleCopy);

  buildSnippet().then(function (snippetText) {
    if (codeEl) codeEl.textContent = snippetText;
  }).catch(function () {
    if (codeEl) {
      codeEl.textContent = 'The snippet preview needs the page to be served over http. Press Copy code on the live site, or open this page from a local server.';
    }
  });
})();
