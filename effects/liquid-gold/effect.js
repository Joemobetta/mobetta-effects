/* Liquid Gold — raw WebGL fragment shader. Pauses off screen and under reduced motion. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-lg]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  var VERTEX = [
    'attribute vec2 a_pos;',
    'void main() {',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAGMENT = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_pointer;',
    'float hash(vec2 p) {',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);',
    '}',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.5;',
    '  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);',
    '  for (int i = 0; i < 5; i++) {',
    '    v += a * noise(p);',
    '    p = rot * p * 2.02 + vec2(1.7, 9.2);',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    'void main() {',
    '  vec2 uv = (2.0 * gl_FragCoord.xy - u_res) / min(u_res.x, u_res.y);',
    '  float t = u_time * 0.055;',
    '  vec2 ptr = (2.0 * u_pointer - u_res) / min(u_res.x, u_res.y);',
    '  vec2 p = uv * 1.15 + ptr * 0.2;',
    '  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t * 0.8) + 3.1));',
    '  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7 + t * 0.7, 9.2)), fbm(p + 3.0 * q + vec2(8.3, 2.8 - t * 0.5)));',
    '  float f = fbm(p + 2.6 * r);',
    '  vec3 deep = vec3(0.012, 0.045, 0.028);',
    '  vec3 green = vec3(0.035, 0.25, 0.12);',
    '  vec3 lime = vec3(0.48, 0.80, 0.22);',
    '  vec3 gold = vec3(0.98, 0.66, 0.26);',
    '  vec3 cream = vec3(1.0, 0.90, 0.62);',
    '  vec3 col = mix(deep, green, smoothstep(0.12, 0.68, f + 0.22 * r.x));',
    '  col = mix(col, lime, smoothstep(0.45, 0.82, q.y + 0.4 * f) * 0.34);',
    '  float ridge = 1.0 - abs(f * 2.0 - 1.0);',
    '  float veins = smoothstep(0.62, 0.94, ridge + 0.22 * q.x);',
    '  col = mix(col, gold, veins * 0.78);',
    '  col = mix(col, cream, smoothstep(0.86, 0.99, ridge) * 0.5);',
    '  float pool = smoothstep(0.55, 0.95, fbm(p * 0.8 + r * 1.2 + vec2(t * 0.6, -t * 0.3)));',
    '  col += gold * pool * 0.16;',
    '  float glow = exp(-dot(uv - ptr, uv - ptr) * 2.2);',
    '  col += vec3(0.42, 0.26, 0.08) * glow;',
    '  float vig = smoothstep(1.8, 0.35, length(uv));',
    '  col *= mix(0.58, 1.0, vig);',
    '  col += (hash(gl_FragCoord.xy + fract(u_time) * vec2(12.3, 7.1)) - 0.5) * 0.018;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  roots.forEach(function (root) {
    var canvas = root.querySelector('[data-lg-canvas]');
    var hint = root.querySelector('[data-lg-hint]');
    if (!canvas) return;

    var gl = null;
    try {
      gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) || canvas.getContext('experimental-webgl', { alpha: false, antialias: false, depth: false, stencil: false });
    } catch (error) {
      gl = null;
    }

    function fallback() {
      root.classList.remove('is-live');
      if (hint) hint.textContent = 'Rich CSS gradient · WebGL is not available here';
    }

    if (!gl) {
      fallback();
      return;
    }

    function compile(type, source) {
      var shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    var vs = compile(gl.VERTEX_SHADER, VERTEX);
    var fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    var program = gl.createProgram();
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      fallback();
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      fallback();
      return;
    }

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.useProgram(program);

    var posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    var resLoc = gl.getUniformLocation(program, 'u_res');
    var timeLoc = gl.getUniformLocation(program, 'u_time');
    var ptrLoc = gl.getUniformLocation(program, 'u_pointer');

    var raf = 0;
    var lastTime = 0;
    var inView = true;
    var reduced = false;
    var frameVisible = true;
    var ready = false;
    var width = 1;
    var height = 1;
    var ptrX = 0.5;
    var ptrY = 0.5;
    var targetX = 0.5;
    var targetY = 0.5;
    var pointerBound = false;

    function resize() {
      var rect = root.getBoundingClientRect();
      var scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.72;
      width = Math.max(1, Math.floor(rect.width * scale));
      height = Math.max(1, Math.floor(rect.height * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }

    function draw(now) {
      if (!ready) return;
      var time = now * 0.001;
      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(timeLoc, time);
      gl.uniform2f(ptrLoc, ptrX * width, (1 - ptrY) * height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function frame(now) {
      raf = 0;
      if (!ready || reduced || !inView || document.hidden || !frameVisible) return;
      if (!lastTime) lastTime = now;
      var delta = Math.min(3, (now - lastTime) / 16.67);
      lastTime = now;
      ptrX += (targetX - ptrX) * Math.min(1, 0.055 * delta);
      ptrY += (targetY - ptrY) * Math.min(1, 0.055 * delta);
      draw(now);
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (!ready || reduced || !inView || document.hidden || !frameVisible || raf) return;
      lastTime = 0;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function drawStill() {
      ptrX = 0.5;
      ptrY = 0.5;
      draw(2400);
    }

    function onPointerMove(event) {
      if (reduced) return;
      var rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    }

    function onPointerLeave() {
      targetX = 0.5;
      targetY = 0.5;
    }

    function bindPointer() {
      if (pointerBound) return;
      pointerBound = true;
      root.addEventListener('pointermove', onPointerMove);
      root.addEventListener('pointerdown', onPointerMove);
      root.addEventListener('pointerleave', onPointerLeave);
      root.addEventListener('pointercancel', onPointerLeave);
    }

    function unbindPointer() {
      if (!pointerBound) return;
      pointerBound = false;
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerdown', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeEventListener('pointercancel', onPointerLeave);
      targetX = 0.5;
      targetY = 0.5;
    }

    function applyMode() {
      reduced = !!(motionQuery && motionQuery.matches);
      if (reduced) {
        stop();
        unbindPointer();
        drawStill();
        if (hint) hint.textContent = 'Live WebGL · calm still frame';
      } else {
        bindPointer();
        if (hint) hint.textContent = 'Live WebGL · Move pointer to stir the gold';
        start();
      }
    }

    gl.clearColor(0.02, 0.06, 0.04, 1);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    resize();
    ready = true;
    drawStill();
    root.classList.add('is-live');

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        if (reduced) drawStill();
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

    canvas.addEventListener('webglcontextlost', function (event) {
      event.preventDefault();
      stop();
      ready = false;
      fallback();
    });

    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMode);
      else if (motionQuery.addListener) motionQuery.addListener(applyMode);
    }

    applyMode();
  });
})();
