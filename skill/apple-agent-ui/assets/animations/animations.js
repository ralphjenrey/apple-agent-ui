/* IOSMotion: small helpers for iOS-feeling motion. No dependencies. Plain script, exposes window.IOSMotion.
   Pairs with animations.css (spring presets) and tokens.css. */
(function (g) {
  'use strict';
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Read a spring preset ('smooth'|'snappy'|'bouncy'|'quick') from the CSS variables. */
  function preset(name) {
    const cs = getComputedStyle(document.documentElement);
    return {
      ease: cs.getPropertyValue('--spring-' + name).trim() || 'cubic-bezier(.32,.72,0,1)',
      dur: parseFloat(cs.getPropertyValue('--spring-' + name + '-dur')) || 600
    };
  }

  /* Real spring physics for gesture hand-offs (keeps the finger's velocity).
     spring({from, to, velocity (units/s), stiffness, damping, mass, onUpdate, onDone}) -> { stop() }
     Good defaults: smooth = {stiffness:220, damping:30}, snappy = {stiffness:300, damping:26}, bouncy = {stiffness:260, damping:16}. */
  function spring(o) {
    const s = Object.assign({ from: 0, to: 1, velocity: 0, stiffness: 220, damping: 28, mass: 1, precision: 0.01, onUpdate() {}, onDone() {} }, o);
    if (reduced()) { s.onUpdate(s.to); s.onDone(); return { stop() {} }; }
    let x = s.from, v = s.velocity, last = performance.now(), raf = 0, dead = false;
    function tick(now) {
      if (dead) return;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
      for (let i = 0; i < n; i++) { v += ((-s.stiffness * (x - s.to) - s.damping * v) / s.mass) * h; x += v * h; }
      s.onUpdate(x);
      if (Math.abs(v) < s.precision && Math.abs(x - s.to) < s.precision) { s.onUpdate(s.to); s.onDone(); return; }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return { stop() { dead = true; cancelAnimationFrame(raf); } };
  }

  /* UIScrollView-style resistance: the further you pull, the less it moves. */
  const rubberBand = (offset, dimension = 300, c = 0.55) => (1 - 1 / ((offset * c) / dimension + 1)) * dimension;

  /* Drag-to-dismiss for bottom sheets. The sheet must use .sheet-motion (or any transform-based hide) with a .show class.
     draggableSheet(sheetEl, { handle: el (default sheetEl), onDismiss() { remove .show, hide scrim }, threshold: 0.3 }) */
  function draggableSheet(sheet, opts) {
    const o = Object.assign({ handle: sheet, onDismiss() {}, threshold: 0.3 }, opts);
    let startY = 0, dy = 0, dragging = false, samples = [], anim = null;
    const setY = (y) => { sheet.style.transform = 'translateY(' + y + 'px)'; };
    o.handle.style.touchAction = 'none';
    o.handle.addEventListener('pointerdown', (e) => {
      if (!sheet.classList.contains('show')) return;
      dragging = true; startY = e.clientY; dy = 0; samples = [{ t: e.timeStamp, y: e.clientY }];
      if (anim) anim.stop();
      sheet.style.transition = 'none';
      o.handle.setPointerCapture(e.pointerId);
    });
    o.handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const raw = e.clientY - startY;
      dy = raw > 0 ? raw : -rubberBand(-raw, 120);
      setY(dy);
      samples.push({ t: e.timeStamp, y: e.clientY }); if (samples.length > 6) samples.shift();
    });
    const end = () => {
      if (!dragging) return; dragging = false;
      const a = samples[0], b = samples[samples.length - 1];
      const vy = (b.y - a.y) / Math.max(1, b.t - a.t);                 // px/ms, positive = downward
      const h = sheet.offsetHeight;
      const dismiss = dy > h * o.threshold || vy > 0.6;
      anim = spring({
        from: dy, to: dismiss ? h + 40 : 0, velocity: vy * 1000,
        stiffness: dismiss ? 170 : 280, damping: dismiss ? 26 : 28, precision: 0.5, onUpdate: setY,
        onDone() { sheet.style.transition = ''; sheet.style.transform = ''; if (dismiss) o.onDismiss(); }
      });
    };
    o.handle.addEventListener('pointerup', end);
    o.handle.addEventListener('pointercancel', end);
  }

  /* FLIP: animate an element from where it was to where it lands after a layout change.
     flip(el, () => { toggle classes or change the DOM here }, { preset: 'smooth' }) */
  function flip(el, change, opts) {
    const p = preset((opts && opts.preset) || 'smooth');
    const a = el.getBoundingClientRect(); change(); const b = el.getBoundingClientRect();
    if (reduced()) return;
    const dx = a.left - b.left, dy = a.top - b.top, sx = a.width / (b.width || 1), sy = a.height / (b.height || 1);
    el.animate([
      { transformOrigin: 'top left', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' },
      { transformOrigin: 'top left', transform: 'none' }
    ], { duration: p.dur, easing: p.ease, fill: 'both' });
  }

  /* Streaming text: fade words in one by one. Returns a Promise. Use on the assistant's answer. */
  function streamWords(el, text, opts) {
    const interval = (opts && opts.interval) || 38;
    el.textContent = '';
    const words = text.split(' ');
    return new Promise((resolve) => {
      let i = 0;
      (function next() {
        if (i >= words.length) return resolve();
        const s = document.createElement('span');
        s.className = 'w'; s.textContent = (i ? ' ' : '') + words[i++];
        if (reduced()) s.style.animation = 'none', s.style.opacity = 1;
        el.appendChild(s);
        setTimeout(next, interval);
      })();
    });
  }

  /* Set --i on children for CSS staggering (capped so long lists don't lag). */
  function stagger(nodes, opts) {
    const max = (opts && opts.max) || 8;
    Array.prototype.forEach.call(nodes, (n, i) => n.style.setProperty('--i', Math.min(i, max)));
  }

  /* Restart a one-shot CSS animation class. */
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  g.IOSMotion = { reduced, preset, spring, rubberBand, draggableSheet, flip, streamWords, stagger, replay };
})(window);
