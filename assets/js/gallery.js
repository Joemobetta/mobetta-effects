/* ==========================================================================
   MoBetta Effects — gallery
   Renders the 21 free effect cards (with live iframe previews and copy-paste
   snippet builders) and the 29 premium preview cards. Free snippet builds use
   each effect's own snippet.html, effect.css and effect.js, with local artwork
   turned into inline data URIs. Premium cards link to full demos and contact.
   ========================================================================== */

(function () {
  'use strict';

  var EFFECTS = [
    {
      slug: "scroll-words",
      name: "Scroll Swap",
      tags: ["Scroll", "Hero"],
      desc: "Swaps one bold phrase for another, line by line, as the visitor scrolls through a pinned section.",
      fit: "Hero, about, service intro",
      height: 560
    },
    {
      slug: "sticky-story",
      name: "Sticky Story",
      tags: ["Story", "Scroll"],
      desc: "Pins a short story on one side while pictures scroll past and the active step stays in sync.",
      fit: "Process, about, seasonal services",
      height: 580
    },
    {
      slug: "before-after-slider",
      name: "Before / After Wipe",
      tags: ["Compare", "Drag"],
      desc: "A draggable split screen that wipes between a before photo and an after photo using clip-path.",
      fit: "Gallery, results, service pages",
      height: 440
    },
    {
      slug: "hover-reveal",
      name: "Hover Reveal",
      tags: ["Hover", "Gallery"],
      desc: "A photo card that shows the finished result on hover, keyboard focus, or tap.",
      fit: "Project cards, gallery, offers",
      height: 440
    },
    {
      slug: "section-reveal",
      name: "Reveal on Scroll",
      tags: ["Scroll", "Entrance"],
      desc: "Fades and lifts each block into place the first time it enters the screen.",
      fit: "Services, features, long pages",
      height: 480
    },
    {
      slug: "number-counter",
      name: "Count Up Stats",
      tags: ["Stats", "Scroll"],
      desc: "Counts each number up from zero when the stats row scrolls into view.",
      fit: "Reviews, jobs done, years open",
      height: 480
    },
    {
      slug: "headline-reveal",
      name: "Staggered Headline",
      tags: ["Entrance", "Hero"],
      desc: "Lifts a big headline word by word, with a soft stagger, as soon as the page loads.",
      fit: "Homepage hero, landing pages, promos",
      height: 440
    },
    {
      slug: "marquee-ticker",
      name: "Service Ticker",
      tags: ["Motion", "Band"],
      desc: "A bold band of service names that scrolls forever and pauses when someone hovers over it.",
      fit: "Between sections, hero footer, service list",
      height: 440
    }
,
    {
      slug: "scroll-filmstrip",
      name: "Scroll Filmstrip",
      tags: ["Scroll", "Gallery"],
      desc: "Pins a wide photo strip and glides it sideways as the visitor scrolls down, with a progress bar and numbered captions.",
      fit: "Project gallery, seasonal work, service area",
      height: 520
    },
    {
      slug: "sticky-stack",
      name: "Sticky Stack",
      tags: ["Scroll", "Cards"],
      desc: "Stacks four offer cards like a deck of lawn-care coupons, pinning each one as the next slides over it.",
      fit: "Seasonal offers, service tiers, step-by-step plans",
      height: 520
    },
    {
      slug: "mower-line",
      name: "Mower Route",
      tags: ["Scroll", "SVG"],
      desc: "Draws a mowing route and rolls a tiny mower along it as the visitor scrolls, then reveals crisp lawn stripes.",
      fit: "Process, service area, how-it-works",
      height: 480
    },
    {
      slug: "magnet-cta",
      name: "Magnet CTA",
      tags: ["Pointer", "Button"],
      desc: "A bold quote button leans toward the pointer and pulls three service chips along with it, then springs back.",
      fit: "Hero call-to-action, booking buttons, phone links",
      height: 440
    },
    {
      slug: "liquid-lens",
      name: "Liquid Lens",
      tags: ["Hover", "Distortion"],
      desc: "A glassy lens follows the pointer over the lawn scene and bends the view like water, while the crisp finish stays underneath.",
      fit: "Before/after photos, featured work, gallery",
      height: 480
    },
    {
      slug: "foil-tilt",
      name: "Foil Tilt Ticket",
      tags: ["3D", "Pointer"],
      desc: "A lawn-care club ticket tilts in 3D with the pointer while a gold foil glare slides across its face.",
      fit: "Membership cards, seasonal passes, gift cards",
      height: 480
    },
    {
      slug: "dot-constellation",
      name: "Dot Constellation",
      tags: ["Canvas", "Interactive"],
      desc: "Glowing gold and green dots drift across a dark sky and link up when they come close, with a headline in the middle.",
      fit: "Hero backdrops, tech-forward service pages, dark sections",
      height: 480
    },
    {
      slug: "liquid-gold",
      name: "Liquid Gold",
      tags: ["WebGL", "Background"],
      desc: "A real WebGL shader pours slow liquid gold and deep green across the background, and leans toward the pointer.",
      fit: "Premium hero backdrops, launch pages, seasonal offers",
      height: 500
    },
    {
      slug: "blob-reveal",
      name: "Blob Reveal",
      tags: ["SVG", "Mask"],
      desc: "An organic blob mask drifts over a lawn scene and morphs between a dull before and a fresh after as you drag or move.",
      fit: "Before/after results, seasonal transformations, hero visuals",
      height: 480
    },
    {
      slug: "spring-type",
      name: "Spring Letters",
      tags: ["Typography", "Motion"],
      desc: "A bold headline bounces in letter by letter on real springs, and each letter jumps when the pointer brushes it.",
      fit: "Hero headlines, offer banners, service intros",
      height: 440
    },
    {
      slug: "odometer",
      name: "Rolling Odometer",
      tags: ["Numbers", "Scroll"],
      desc: "Counts up like a mechanical odometer, with each digit wheel rolling into place as the stats enter view.",
      fit: "Jobs completed, happy neighbors, years in business",
      height: 440
    },
    {
      slug: "spotlight-grid",
      name: "Spotlight Grid",
      tags: ["Cursor", "Gallery"],
      desc: "A moving spotlight reveals a grid of rich lawn and home scenes from the dark, and follows the pointer or finger across the grid.",
      fit: "Portfolio grid, service gallery, showcase sections",
      height: 520
    },
    {
      slug: "scratch-reveal",
      name: "Scratch & Save",
      tags: ["Canvas", "Offer"],
      desc: "Scratches off a gold foil layer with a finger or mouse to reveal a seasonal lawn-care offer. A button reveals it too.",
      fit: "Seasonal promos, coupon offers, launch reveals",
      height: 500
    }
  ];

  var PREMIUM_EFFECTS = [
    {
      slug: "kinetic-headline",
      name: "Kinetic Headline",
      tags: ["Typography", "Entrance"],
      desc: "Turns a bold hero headline into a word-by-word 3D flip that lands with a soft stagger.",
      fit: "Homepage hero, launch banner",
      height: 400
    },
    {
      slug: "scroll-highlight-text",
      name: "Scroll Highlight Copy",
      tags: ["Scroll", "Typography"],
      desc: "Brightens a paragraph word by word as the visitor scrolls, keeping the eye on the message.",
      fit: "About, service intro, brand story",
      height: 460
    },
    {
      slug: "parallax-collage",
      name: "Parallax Collage",
      tags: ["Scroll", "Depth"],
      desc: "Layers tilted photo cards at different speeds for a rich sense of depth as the page scrolls.",
      fit: "Gallery, featured work, seasonal promos",
      height: 460
    },
    {
      slug: "aperture-reveal",
      name: "Aperture Reveal",
      tags: ["Scroll", "Mask"],
      desc: "Opens a circular window through the headline as you scroll to reveal the bright hero scene beneath.",
      fit: "Hero, campaign, new service reveal",
      height: 480
    },
    {
      slug: "horizontal-story",
      name: "Horizontal Story",
      tags: ["Scroll", "Pinned"],
      desc: "Pins the section and moves three story panels sideways as the visitor keeps scrolling down.",
      fit: "Process, package tiers, project timeline",
      height: 460
    },
    {
      slug: "stacked-card-deck",
      name: "Stacked Card Deck",
      tags: ["Scroll", "Cards"],
      desc: "Stacks feature cards on top of each other and scales them back as the next one arrives.",
      fit: "Services, reasons to choose you, plans",
      height: 500
    },
    {
      slug: "magnetic-button",
      name: "Magnetic Button",
      tags: ["Hover", "Cursor"],
      desc: "A call-to-action that leans toward the pointer with a springy pull and a crisp shine.",
      fit: "Hero CTA, booking link, phone button",
      height: 360
    },
    {
      slug: "spotlight-cards",
      name: "Spotlight Cards",
      tags: ["Hover", "Cards"],
      desc: "Cards that catch a soft spotlight under the pointer and light their border as it moves.",
      fit: "Services, features, pricing tiers",
      height: 440
    },
    {
      slug: "tilt-showcase",
      name: "3D Tilt Showcase",
      tags: ["3D", "Hover"],
      desc: "A layered card that tilts in 3D with the pointer, complete with a moving glare and depth.",
      fit: "Featured offer, membership card, gallery",
      height: 440
    },
    {
      slug: "cursor-peek",
      name: "Cursor Image Peek",
      tags: ["Hover", "Reveal"],
      desc: "Service links that reveal a floating preview card which follows the pointer or keyboard focus.",
      fit: "Service list, menu, portfolio index",
      height: 440
    },
    {
      slug: "text-scramble",
      name: "Text Scramble",
      tags: ["Typography", "Hover"],
      desc: "Scrambles letters like a slot machine, then settles on a sharp headline on view or hover.",
      fit: "Hero, section title, promo callout",
      height: 380
    },
    {
      slug: "marquee-velocity",
      name: "Scroll Velocity Type",
      tags: ["Motion", "Typography"],
      desc: "Oversized type bands that speed up, slow down, and tilt with the pace of the scroll.",
      fit: "Between sections, hero footer, brand statement",
      height: 420
    },
    {
      slug: "radial-stats",
      name: "Radial Stats",
      tags: ["Stats", "Scroll"],
      desc: "Three progress rings sweep around each number as the row enters view.",
      fit: "Results, reviews, years in business",
      height: 400
    },
    {
      slug: "line-hover-list",
      name: "Line Hover List",
      tags: ["Hover", "Typography"],
      desc: "Numbered service rows where lines draw in and labels slide on hover or keyboard focus.",
      fit: "Services index, process list, menu",
      height: 460
    },
    {
      slug: "filter-gallery",
      name: "Filter Gallery",
      tags: ["UI", "Gallery"],
      desc: "Animated filter chips sort a grid of project cards with a smooth, accessible reflow.",
      fit: "Portfolio, menu, before/after gallery",
      height: 500
    },
    {
      slug: "aurora-mesh",
      name: "Aurora Mesh",
      tags: ["Hero", "Background"],
      desc: "Slow-moving color clouds and fine grain add a rich, living backdrop to any hero.",
      fit: "Homepage hero, offer section, event page",
      height: 440
    },
    {
      slug: "glass-dock",
      name: "Glass Dock",
      tags: ["UI", "Navigation"],
      desc: "A floating frosted dock with a sliding active pill and a changing caption for each item.",
      fit: "Quick links, social bar, product switcher",
      height: 400
    },
    {
      slug: "sticky-tabs",
      name: "Scroll Sync Tabs",
      tags: ["Scroll", "UI"],
      desc: "A sticky tab bar that keeps pace with the scrolling section and lets visitors jump ahead.",
      fit: "Services, packages, multi-step explainers",
      height: 480
    },
    {
      slug: "orbit-badges",
      name: "Orbit Badges",
      tags: ["Hero", "Motion"],
      desc: "Service badges circle a central promise in two slow orbits, pausing on hover or focus.",
      fit: "Hero, service area, trust builder",
      height: 460
    },
    {
      slug: "rotating-roles",
      name: "Rotating Roles",
      tags: ["Typography", "Motion"],
      desc: "A vertical word roller that cycles through who you help, with a clean static fallback.",
      fit: "Hero, service area, taglines",
      height: 380
    },
    {
      slug: "curtain-reveal",
      name: "Curtain Reveal",
      tags: ["Entrance", "Hero"],
      desc: "Split panels open like a stage curtain on view to reveal the headline and offer below.",
      fit: "Homepage hero, seasonal promo, launch",
      height: 440
    },
    {
      slug: "bento-grid",
      name: "Bento Hover Grid",
      tags: ["Layout", "Hover"],
      desc: "A tidy bento grid where the active tile expands and reveals its caption on hover or focus.",
      fit: "Features, services, pricing highlights",
      height: 460
    },
    {
      slug: "scroll-zoom-hero",
      name: "Scroll Zoom Hero",
      tags: ["Scroll", "Hero"],
      desc: "A pinned hero where the headline lifts and the visual zooms out as the visitor scrolls.",
      fit: "Homepage hero, product or service launch",
      height: 460
    },
    {
      slug: "masked-type",
      name: "Masked Type",
      tags: ["Typography", "Hover"],
      desc: "Huge display type with a color field clipped inside the letters, moving with the pointer.",
      fit: "Brand statement, hero, event banner",
      height: 400
    },
    {
      slug: "smooth-accordion",
      name: "Smooth Accordion",
      tags: ["UI", "Content"],
      desc: "A clean FAQ accordion with smooth height motion, crisp icons, and proper keyboard support.",
      fit: "FAQ, pricing questions, service details",
      height: 460
    },
    {
      slug: "svg-draw",
      name: "Scroll SVG Draw",
      tags: ["Scroll", "SVG"],
      desc: "An SVG route and star draw themselves in step with the scroll, then finish with a pulse.",
      fit: "Process map, service area, brand story",
      height: 440
    },
    {
      slug: "split-hover-panels",
      name: "Split Hover Panels",
      tags: ["Hover", "Layout"],
      desc: "Two bold panels share the screen; the hovered or focused one widens to show its details.",
      fit: "Residential vs commercial, two offers",
      height: 440
    },
    {
      slug: "testimonial-flow",
      name: "Testimonial Flow",
      tags: ["UI", "Quotes"],
      desc: "A calm auto-playing quote carousel with dots, arrows, pause on hover, and full keyboard support.",
      fit: "Reviews, testimonials, case study proof",
      height: 440
    },
    {
      slug: "cursor-glow-trail",
      name: "Cursor Glow Trail",
      tags: ["Cursor", "Motion"],
      desc: "A soft field of light follows the pointer with glowing particles and a smooth trail.",
      fit: "Hero, dark sections, premium brand pages",
      height: 420
    }
  ];

  var ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2.5"></rect><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"></path></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12.5l4.6 4.6L19.5 6.8"></path></svg>';
  var ICON_ALERT = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 7v6"></path><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>';

  var grid = document.getElementById('effects-grid');
  var premiumGrid = document.getElementById('premium-grid');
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

  function premiumMailto(effect) {
    return 'mailto:joseph@joemobetta.com?subject=' + encodeURIComponent('Premium effect: ' + effect.name);
  }

  function renderPremiumCards() {
    if (!premiumGrid) return;

    var html = PREMIUM_EFFECTS.map(function (effect, index) {
      var tagLine = effect.tags.join(' · ');

      return (
        '<article class="premium-card" id="premium-' + effect.slug + '" aria-labelledby="premium-title-' + effect.slug + '">' +
          '<div class="premium-card__top">' +
            '<div class="premium-card__meta">' +
              '<span class="premium-card__num" aria-hidden="true">P' + pad(index + 1) + '</span>' +
              '<span class="premium-card__tag">' + tagLine + '</span>' +
              '<span class="premium-card__badge">Pro</span>' +
            '</div>' +
            '<h3 class="premium-card__title" id="premium-title-' + effect.slug + '">' + effect.name + '</h3>' +
            '<p class="premium-card__desc">' + effect.desc +
              '<span class="premium-card__fit"><span>Best for</span> ' + effect.fit + '</span>' +
            '</p>' +
          '</div>' +
          '<div class="premium-card__stage" style="--stage-h:' + effect.height + 'px">' +
            '<iframe src="effects/' + effect.slug + '/demo.html?embed=1" title="Live premium demo of ' + escapeAttribute(effect.name) + '. Interact with it inside this card." loading="lazy"></iframe>' +
          '</div>' +
          '<div class="premium-card__foot">' +
            '<span class="premium-card__lock">Pro preview</span>' +
            '<div class="premium-card__links">' +
              '<a class="premium-card__cta" href="' + premiumMailto(effect) + '" aria-label="Ask about the ' + escapeAttribute(effect.name) + ' premium effect">Add to my site <span aria-hidden="true">→</span></a>' +
              '<a class="demo-link" href="effects/' + effect.slug + '/demo.html" target="_blank" rel="noopener">Full demo <span aria-hidden="true">↗</span></a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    premiumGrid.innerHTML = html;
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

  function setupFrameVisibility() {
    var frames = Array.prototype.slice.call(document.querySelectorAll('.effect-card__stage iframe, .premium-card__stage iframe'));
    if (!frames.length) return;

    var origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
    var visibleMap = new Map();

    function notify(frame, visible) {
      try {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'mobetta:visibility', visible: visible }, origin);
        }
      } catch (error) {
        /* The preview is not ready yet; the load handler will retry. */
      }
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var frame = entry.target;
          visibleMap.set(frame, entry.isIntersecting);
          notify(frame, entry.isIntersecting);
        });
      }, { rootMargin: '120px 0px', threshold: 0.01 });

      frames.forEach(function (frame) {
        visibleMap.set(frame, true);
        frame.addEventListener('load', function () {
          notify(frame, visibleMap.get(frame) !== false);
        });
        observer.observe(frame);
      });
    } else {
      frames.forEach(function (frame) {
        frame.addEventListener('load', function () {
          notify(frame, true);
        });
      });
    }
  }

  function init() {
    renderCards();
    renderPremiumCards();
    setupFrameVisibility();

    if (grid) {
      grid.addEventListener('click', function (event) {
        var button = event.target.closest('.copy-btn');
        if (button) handleCopyClick(button);
      });
    }

    var hash = window.location.hash;
    if (hash.indexOf('#effect-') === 0 || hash.indexOf('#premium-') === 0) {
      var target = document.getElementById(hash.slice(1));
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
