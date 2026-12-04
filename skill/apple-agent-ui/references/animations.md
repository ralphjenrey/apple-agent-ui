# iOS motion guide for agent UIs

Files: `assets/animations/animations.css` (spring presets + animation classes), `assets/animations/animations.js` (`window.IOSMotion` helpers), `assets/animations/demo.html` (every animation, interactive; open it to see the intended feel).

## Contents
- Principles
- Spring presets and timing scale
- Agent event → animation map
- Recipes (spinner, sheet, glow, morph, tabs)
- JS helpers
- Accessibility and performance

## Principles

1. **Springs, not eases.** iOS motion has momentum and settles. Use the `--spring-*` variables; reserve plain ease curves for color and opacity only.
2. **Interruptible and gesture-linked.** Anything the user can drag (sheets, sidebar) must follow the finger 1:1, then hand off to a spring that inherits the release velocity (`IOSMotion.spring`, `draggableSheet`). Never lock the UI during an animation.
3. **Motion explains cause.** A sheet rises from where the action came from; a message enters from the composer’s direction; a check draws where the spinner was. If an animation doesn’t explain something, cut it.
4. **Small distances, short stagger.** Entrances travel ≤ 24px. Stagger 50ms per item, cap at 8 items, so lists never feel slow.
5. **Calm while waiting.** Long-running agent states loop slowly and quietly (2s shimmer, 4s glow rotation). Nothing bounces forever.
6. **Transform and opacity only** for anything frequent. The few exceptions (glass morph animating width/height/radius, word-fade blur on text) are small, one-off, and bounded in size.

## Spring presets and timing scale

Mirrors SwiftUI’s `.smooth`, `.snappy`, `.bouncy`. Each has `--spring-X` (the curve) and `--spring-X-dur` (settle time). Use them as `transition: transform var(--spring-smooth-dur) var(--spring-smooth)`.

| Preset | Bounce | Settle | Use for |
|---|---|---|---|
| `quick` | 0 | ~300ms | press feedback, small hover/focus changes |
| `snappy` | 0.15 | ~510ms | tab thumb, menus morphing, toggles of layout |
| `smooth` | 0 | ~670ms | sheets, sidebar, message entrance, page-level moves |
| `bouncy` | 0.3 | ~800ms | success pops, toggle knob, badge bump, playful confirmations |

`linear()` springs need Safari 17.2+ / Chrome 113+; older browsers get cubic-bezier fallbacks automatically.

Fixed timings: color/opacity fades 150–250ms; scrim 300ms; shimmer 2s; glow rotation 4s; typing dots 1.2s; spinner 1s (12 steps).

## Agent event → animation map

| Event | Animation |
|---|---|
| User sends a message | bubble `.msg-in`; composer clears instantly; send button `.press` |
| Agent starts thinking | `.shimmer` label ("Thinking…") and/or `.typing` dots; `.ai-glow.on` on the composer wrapper |
| Thinking finishes | shimmer replaced by static "Thought for 6s" (crossfade 200ms), glow `.on` removed |
| Tool call starts | row `.slide-up` into the process card; 12-tick `.spinner` at the right |
| Tool call succeeds | spinner swaps to `.draw-check.play` (ring and check draw) |
| Tool call fails | row gets `.shake` once; icon turns orange/red; inline "Try again" fades in |
| Plan step completes | ring fills green with spring (`--spring-bouncy`); next step ring turns accent |
| Approval needed | scrim fades 300ms, sheet `.sheet-motion.show` springs up; drag handle active |
| Answer streams | `IOSMotion.streamWords` into the text block; caret not needed |
| New background result | badge `.bump`; no sound or flashing |
| Loading history | `.skeleton` bars, then content `.fade-in` |
| Mode change (Chat / Tasks) | `.tabs-motion` thumb slides; content crossfades 200ms |
| "+" opens attachments | `.morph` capsule grows into the menu card |

## Recipes

**12-tick spinner** (UIActivityIndicator look):
```html
<svg class="spinner" viewBox="0 0 24 24">
  <!-- 12 lines, i = 0..11: -->
  <line x1="12" y1="3" x2="12" y2="7" transform="rotate(30*i 12 12)" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.1+0.9*(i+1)/12"/>
</svg>
```
Write the 12 lines out with the rotation and opacity computed per `i`. `.spinner` steps the whole SVG around in 12 jumps.

**Sheet with drag-to-dismiss:**
```html
<div class="scrim-motion" id="scrim"></div>
<div class="sheet-motion" id="sheet"><!-- grab handle + content --></div>
```
```js
const show = () => { sheet.classList.add('show'); scrim.classList.add('show'); };
const hide = () => { sheet.classList.remove('show'); scrim.classList.remove('show'); };
IOSMotion.draggableSheet(sheet, { handle: sheet, onDismiss: hide });
```
`.sheet-motion` only hides with `translateY`; position and glass styling are yours. If the sheet is horizontally centered with a transform, center it with `left`/`margin` instead so the drag transform doesn’t clobber it.

**Agent glow:** wrap the composer: `<div class="ai-glow" style="--glow-r:28px"><div class="composer glass">…</div></div>`; toggle `.on` with agent activity. Keep `--glow-r` equal to the child’s border-radius.

**Glass morph:** `.morph` (capsule) + `.morph-btn` + `.morph-body`; toggle `.open`; set `--open-h` to the menu height. Keep contents short; layout-animating a big container is costly.

**Tabs:** `<div class="tabs-motion" style="--n:3; --idx:0"><div class="thumb"></div>…buttons…</div>`; set `--idx` on click.

## JS helpers (`IOSMotion`)

- `spring({from, to, velocity, stiffness, damping, onUpdate, onDone})`: real spring physics for gesture hand-offs. Velocity in units/second.
- `rubberBand(offset, dimension, c)`: over-scroll resistance.
- `draggableSheet(el, {handle, onDismiss, threshold})`: pointer-driven dismissal; dismisses past 30% of height or a flick over 0.6px/ms; rubber-bands upward.
- `flip(el, changeFn, {preset})`: animate an element from its old layout to its new one (reorders, expanding rows).
- `streamWords(el, text, {interval})`: word-by-word fade-in; returns a Promise.
- `stagger(nodes, {max})`: sets `--i` for `.stagger`.
- `replay(el, cls)`: restart a one-shot animation class.
- `preset(name)`, `reduced()`: read a spring from CSS; check reduced-motion.

## Accessibility and performance

- `prefers-reduced-motion` is handled in `animations.css`: entrances become short fades, loops stop, springs collapse to ~0ms, and `IOSMotion.spring` jumps straight to its target. Keep meaning (success, error) visible through color and icons.
- Never convey state by motion alone; pair the shake with an error message and the spinner with a label.
- Add `will-change: transform` only to elements that are actively dragged (the sheet does); remove it otherwise.
- Don’t animate `backdrop-filter` blur radius; fade opacity or move the element instead.
- Cap simultaneous infinite animations (shimmer, glow, skeletons) to a few on screen; they cost battery.
