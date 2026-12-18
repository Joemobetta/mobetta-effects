/* ==========================================================================
   MoBetta Effects — gallery
   Renders one card per effect, loads the live demo in an iframe, and builds
   the copy-paste snippet from each effect's own snippet.html, effect.css and
   effect.js (with local artwork turned into inline data URIs).
   ========================================================================== */

(function () {
  'use strict';

  var EFFECTS = [
    {
      slug: 'scroll-words',
      name: 'Scroll Swap',
      tags: ['Scroll', 'Hero'],
      desc: 'Swaps one bold phrase for another, line by line, as the visitor scrolls through a pinned section.',
      fit: 'Hero, about, service intro',
      height: 560
    },
    {
      slug: 'sticky-story',
      name: 'Sticky Story',
      tags: ['Story', 'Scroll'],
      desc: 'Pins a short story on one side while pictures scroll past and the active step stays in sync.',
      fit: 'Process, about, seasonal services',
      height: 580
    },
    {
      slug: 'before-after-slider',
      name: 'Before / After Wipe',
      tags: ['Compare', 'Drag'],
      desc: 'A draggable split screen that wipes between a before photo and an after photo using clip-path.',
      fit: 'Gallery, results, service pages',
      height: 440
    },
    {
      slug: 'hover-reveal',
      name: 'Hover Reveal',
      tags: ['Hover', 'Gallery'],
      desc: 'A photo card that shows the finished result on hover, keyboard focus, or tap.',
      fit: 'Project cards, gallery, offers',
      height: 440
    },
    {
      slug: 'section-reveal',
      name: 'Reveal on Scroll',
      tags: ['Scroll', 'Entrance'],
      desc: 'Fades and lifts each block into place the first time it enters the screen.',
      fit: 'Services, features, long pages',
      height: 480
    },
    {
      slug: 'number-counter',
      name: 'Count Up Stats',
      tags: ['Stats', 'Scroll'],
      desc: 'Counts each number up from zero when the stats row scrolls into view.',
      fit: 'Reviews, jobs done, years open',
      height: 480
    },
    {
      slug: 'headline-reveal',
      name: 'Staggered Headline',
      tags: ['Entrance', 'Hero'],
      desc: 'Lifts a big headline word by word, with a soft stagger, as soon as the page loads.',
      fit: 'Homepage hero, landing pages, promos',
      height: 440
    },
    {
      slug: 'marquee-ticker',
      name: 'Service Ticker',
      tags: ['Motion', 'Band'],
      desc: 'A bold band of service names that scrolls forever and pauses when someone hovers over it.',
      fit: 'Between sections, hero footer, service list',
      height: 440
    }
  ];

  var ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2.5"></rect><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"></path></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12.5l4.6 4.6L19.5 6.8"></path></svg>';
  var ICON_ALERT = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 7v6"></path><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>';

  var grid = document.getElementById('effects-grid');
  var toast = document.getElementById('toast');
  var assetCache = new Map();
  var snippetCache = new Map();
  var toastTimer = null;

  function pad(number) {
    return String(number).padStart(2, '0');
  }

  function escapeAttribute(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderCards() {
    if (!grid) return;

    var html = EFFECTS.map(function (effect, index) {
      var tags = effect.tags.map(function (tag) {
        return '<span class="effect-card__tag">' + tag + '</span>';
      }).join('');

      return (
        '<article class="effect-card" id="effect-' + effect.slug + '" aria-labelledby="effect-title-' + effect.slug + '">' +
          '<div class="effect-card__top">' +
            '<div class="effect-card__meta">' +
              '<span class="effect-card__num" aria-hidden="true">' + pad(index + 1) + '</span>' +
              '<div class="effect-card__tags" aria-label="Effect type">' + tags + '</div>' +
            '</div>' +
            '<h3 class="effect-card__title" id="effect-title-' + effect.slug + '">' + effect.name + '</h3>' +
            '<p class="effect-card__desc">' + effect.desc +
              '<span class="effect-card__fit"><span>Best for</span> ' + effect.fit + '</span>' +
            '</p>' +
          '</div>' +
          '<div class="effect-card__stage" style="--stage-h:' + effect.height + 'px">' +
            '<iframe src="effects/' + effect.slug + '/demo.html?embed=1" title="Live demo of ' + escapeAttribute(effect.name) + '. Interact with it inside this card." loading="lazy"></iframe>' +
          '</div>' +
          '<div class="effect-card__foot">' +
            '<button class="copy-btn" type="button" data-copy="' + effect.slug + '" aria-label="Copy code for ' + escapeAttribute(effect.name) + '">' +
              '<span class="copy-btn__icon" aria-hidden="true">' + ICON_COPY + '</span>' +
              '<span class="copy-btn__text">Copy code</span>' +
            '</button>' +
            '<a class="demo-link" href="effects/' + effect.slug + '/demo.html" target="_blank" rel="noopener">Full demo <span aria-hidden="true">↗</span></a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.innerHTML = html;
  }

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  function fetchText(path) {
    return fetch(path).then(function (response) {
      if (!response.ok) {
        throw new Error('Could not load ' + path + ' (' + response.status + ')');
      }
      return response.text();
    });
  }

  function toBase64(text) {
    var bytes = new TextEncoder().encode(text);
    var binary = '';
    for (var i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  function inlineLocalAssets(fragment, css, basePath) {
    var cssPattern = /url\(\s*(["']?)(assets\/[^"')]+)\1\s*\)/g;
    var htmlPattern = /(\bsrc=)(["'])(assets\/[^"']+)\2/g;
    var paths = [];

    Array.from(css.matchAll(cssPattern)).forEach(function (match) {
      if (paths.indexOf(match[2]) === -1) paths.push(match[2]);
    });
    Array.from(fragment.matchAll(htmlPattern)).forEach(function (match) {
      if (paths.indexOf(match[3]) === -1) paths.push(match[3]);
    });

    return Promise.all(paths.map(function (assetPath) {
      var cacheKey = basePath + assetPath;
      if (assetCache.has(cacheKey)) {
        return assetCache.get(cacheKey);
      }
      return fetchText(cacheKey).then(function (svg) {
        var uri = 'data:image/svg+xml;base64,' + toBase64(svg);
        assetCache.set(cacheKey, uri);
        return uri;
      });
    })).then(function (uris) {
      var uriByPath = new Map();
      paths.forEach(function (assetPath, index) {
        uriByPath.set(assetPath, uris[index]);
      });

      return {
        fragment: fragment.replace(htmlPattern, function (_match, attr, _quote, assetPath) {
          return attr + '"' + uriByPath.get(assetPath) + '"';
        }),
        css: css.replace(cssPattern, function (_match, _quote, assetPath) {
          return 'url("' + uriByPath.get(assetPath) + '")';
        })
      };
    });
  }

  function buildSnippet(effect) {
    if (snippetCache.has(effect.slug)) {
      return snippetCache.get(effect.slug);
    }

    var basePath = 'effects/' + effect.slug + '/';

    var work = Promise.all([
      fetchText(basePath + 'snippet.html'),
      fetchText(basePath + 'effect.css'),
      fetchText(basePath + 'effect.js')
    ]).then(function (parts) {
      var fragment = parts[0];
      var css = parts[1];
      var js = parts[2];

      return inlineLocalAssets(fragment, css, basePath).then(function (inlined) {
        var lines = [
          '<!-- MoBetta Effects: ' + effect.name + ' -->',
          '<!-- Paste this whole block into the <body> of any HTML page. -->',
          inlined.fragment.trim(),
          '<style>\n/* Page base. Remove this line if your page already has a reset. */\nbody { margin: 0; }\n\n' + inlined.css.trim() + '\n</style>'
        ];

        if (js.trim()) {
          lines.push('<script>\n' + js.trim().replace(/<\/script/gi, '<\\/script') + '\n<\/script>');
        }

        return lines.join('\n\n') + '\n';
      });
    });

    snippetCache.set(effect.slug, work);
    work.catch(function () {
      snippetCache.delete(effect.slug);
    });
    return work;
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

  function resetButton(button) {
    button.classList.remove('is-copied', 'is-error');
    button.querySelector('.copy-btn__icon').innerHTML = ICON_COPY;
    button.querySelector('.copy-btn__text').textContent = 'Copy code';
    button.setAttribute('aria-label', 'Copy code for ' + button.dataset.name);
    button.removeAttribute('data-busy');
  }

  function handleCopyClick(button) {
    var slug = button.dataset.copy;
    var effect = EFFECTS.find(function (item) { return item.slug === slug; });
    if (!effect || button.dataset.busy === 'true') return;

    button.dataset.busy = 'true';
    button.dataset.name = effect.name;
    button.querySelector('.copy-btn__icon').innerHTML = ICON_COPY;
    button.querySelector('.copy-btn__text').textContent = 'Copying…';

    buildSnippet(effect)
      .then(copyText)
      .then(function (copied) {
        if (!copied) throw new Error('Clipboard is not available in this browser.');

        button.classList.add('is-copied');
        button.querySelector('.copy-btn__icon').innerHTML = ICON_CHECK;
        button.querySelector('.copy-btn__text').textContent = 'Copied!';
        button.setAttribute('aria-label', 'Copied code for ' + effect.name);
        showToast(effect.name + ' code copied. Paste it into your page.');

        window.setTimeout(function () {
          resetButton(button);
        }, 2400);
      })
      .catch(function (error) {
        button.classList.add('is-error');
        button.querySelector('.copy-btn__icon').innerHTML = ICON_ALERT;
        button.querySelector('.copy-btn__text').textContent = 'Copy failed';
        button.setAttribute('aria-label', 'Copy failed for ' + effect.name);
        showToast('Could not copy the code. Open the site through a local server or the live site, then try again.');
        window.setTimeout(function () {
          resetButton(button);
        }, 3200);
        if (window.console && console.error) {
          console.error('MoBetta Effects copy error:', error);
        }
      })
      .then(function () {
        if (!button.classList.contains('is-copied') && !button.classList.contains('is-error')) {
          button.removeAttribute('data-busy');
        }
      });
  }

  function init() {
    renderCards();

    if (grid) {
      grid.addEventListener('click', function (event) {
        var button = event.target.closest('.copy-btn');
        if (button) handleCopyClick(button);
      });
    }

    if (window.location.hash.indexOf('#effect-') === 0) {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ block: 'start' });
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
