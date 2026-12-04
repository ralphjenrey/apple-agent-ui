# Component patterns

All snippets assume `tokens.css` variables. Class names match `assets/template.html` where a component exists there.

## Contents
- Buttons
- Segmented control
- Toggle switch
- Suggestion chips
- Status pill
- Inline error / banner
- Command palette (⌘K)
- Toolbar (floating glass)
- Large-title header (iOS)
- Floating tab bar / glass on glass
- Context / source chips
- Empty state
- Icon set (inline SVG)

---

## Buttons

Three kinds only: filled (primary), tinted (secondary), plain (text). All are capsules. A filled button gets a 1px inner top highlight (`box-shadow: inset 0 1px 0 rgba(255,255,255,.4)`) so it reads as glass-tinted rather than flat. Floating icon buttons use `.glass` and a circular shape.

```css
.btn { font: 500 var(--fs-body)/1 var(--font); border: 0; border-radius: var(--r-pill);
  padding: 12px 18px; min-height: 44px; cursor: pointer; transition: opacity var(--t-fast) var(--ease), transform var(--t-fast) var(--ease); }
.btn:active { transform: scale(.97); opacity: .7; }
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-tinted  { background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent); }
.btn-plain   { background: none; color: var(--accent); padding-inline: 8px; }
.btn-destructive { background: var(--red); color: #fff; }
@media (min-width: 761px) { .btn { min-height: 28px; padding: 6px 14px; font-size: var(--fs-small); } }
```

## Segmented control

For switching modes (e.g. Chat / Tasks / Files). The selected thumb is a small glass capsule; animate it sliding with the spring easing.

```html
<div class="seg" role="tablist">
  <button role="tab" aria-selected="true">Chat</button>
  <button role="tab" aria-selected="false">Tasks</button>
</div>
```
```css
.seg { display:inline-grid; grid-auto-flow:column; grid-auto-columns:1fr; background:var(--fill); border-radius:999px; padding:3px; }
.seg button { border:0; background:none; font:500 var(--fs-small)/1 var(--font); color:var(--label); padding:8px 18px; border-radius:999px; cursor:pointer; transition:background var(--t-fast) var(--ease), box-shadow var(--t-fast) var(--ease); }
.seg button[aria-selected="true"] { background:var(--glass-strong); box-shadow:inset 0 1px 0 var(--glass-edge), 0 2px 8px rgba(0,0,0,.12); }
```

## Toggle switch (e.g. "Auto-approve safe actions")

```html
<label class="switch"><input type="checkbox"><span></span></label>
```
```css
.switch { position:relative; width:51px; height:31px; display:inline-block; }
.switch input { position:absolute; opacity:0; inset:0; }
.switch span { position:absolute; inset:0; border-radius:999px; background:var(--fill-strong); transition:background var(--t-med) var(--ease); }
.switch span::after { content:""; position:absolute; top:2px; left:2px; width:27px; height:27px; border-radius:50%; background:#fff; box-shadow:0 2px 4px rgba(0,0,0,.25); transition:transform var(--t-med) var(--spring); }
.switch input:checked + span { background:var(--green); }
.switch input:checked + span::after { transform:translateX(20px); }
.switch input:focus-visible + span { outline:2px solid color-mix(in srgb,var(--accent) 40%,transparent); outline-offset:2px; }
```

## Suggestion chips

```css
.chip { color:var(--label); border:0; border-radius:var(--r-pill); padding:11px 16px; font:500 var(--fs-small)/1 var(--font); cursor:pointer; transition:transform var(--t-med) var(--spring); } /* + .glass */
.chip:hover { transform:translateY(-1px); }
```

## Status pill

Dot + word, no filled backgrounds. `running` pulses softly.

```html
<span class="status"><i class="dot running"></i>Running</span>
```
```css
.status { display:inline-flex; align-items:center; gap:6px; font:500 var(--fs-caption)/1 var(--font); color:var(--label-2); }
.dot { width:8px; height:8px; border-radius:50%; background:var(--label-3); }
.dot.running { background:var(--accent); animation:pulse 1.4s var(--ease) infinite; }
.dot.done { background:var(--green); } .dot.warn { background:var(--orange); } .dot.error { background:var(--red); }
@keyframes pulse { 50% { opacity:.35; } }
```

## Inline error / banner

```html
<div class="banner warn" role="status">
  <svg>…</svg><span>Couldn’t reach the calendar. </span><button class="btn-plain">Try again</button>
</div>
```
```css
.banner { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:var(--r-card); font-size:var(--fs-small); background:color-mix(in srgb,var(--orange) 14%, var(--surface)); color:var(--label); }
.banner.error { background:color-mix(in srgb,var(--red) 12%, var(--surface)); }
.banner svg { width:18px; height:18px; color:var(--orange); flex:none; } .banner.error svg { color:var(--red); }
```

## Command palette (⌘K, macOS)

Centered 560px glass panel on a scrim, 26px radius, big borderless input, results as rows with a selected row filled `--accent` at 14% (or solid accent with white text for the keyboard-selected row). Group headers in `--label-2` caption size. Close on Esc and scrim click. Footer hints in caption: "↑↓ to navigate · ↵ to run".

```css
.palette { position:fixed; top:14vh; left:50%; transform:translateX(-50%); width:min(560px,92vw);
  background:var(--glass-strong); backdrop-filter:blur(40px) saturate(190%); -webkit-backdrop-filter:blur(40px) saturate(190%);
  border-radius:26px; box-shadow:inset 0 1px 0 var(--glass-edge), inset 0 0 0 .5px var(--glass-rim), var(--glass-shadow); overflow:hidden; }
.palette input { width:100%; border:0; background:none; padding:16px 18px; font:400 var(--fs-title3)/1.2 var(--font); color:var(--label); outline:none; border-bottom:.5px solid var(--separator); }
.palette .row { display:flex; gap:10px; align-items:center; padding:9px 18px; font-size:var(--fs-small); }
.palette .row { margin:0 8px; border-radius:14px; }
.palette .row[aria-selected="true"] { background:var(--accent); color:#fff; }
```

## Toolbar (floating glass, both platforms)

No full-width bar. Three floating glass pieces over the content: a circular back/sidebar button on the left, a capsule title pill in the centre, a circular action button on the right (grid `1fr auto 1fr`). Add a soft **scroll edge** under the status bar: a fixed element with `backdrop-filter: blur(14px)` and a `mask-image` fading to transparent, so scrolled content dissolves instead of hitting a hard line. On macOS, controls are 38px and the toolbar sits 8px from the window top.

## Large-title header (iOS)

Title at 34px/700 with -0.02em tracking that collapses to a centered 17px/600 title inside a glass capsule on scroll (toggle a class when `scrollTop > 40`; transition opacity and font-size over `--t-med`).

## Context / source chips

Small attachments or sources under a message: 28px tall pills with a 14px icon, filename truncated to ~20 chars, `--fill` background, no border. Tap opens a preview sheet.

## Empty state

Centered column, max-width 520px: hero title (34px/700), one sentence in `--label-2`, then a wrap of 3–4 chips. No illustration, no logo animation. Composer stays visible below.

## Floating tab bar / mode switcher (iOS)

For apps with sections (Chat · Tasks · Files). A glass capsule inset 12px from the bottom and sides, 64px tall, containing 3–4 icon+label items. The selected item gets a `--fill` capsule behind it and the accent color; others use `--label-2`. When the keyboard is up, the composer replaces it.

## Glass on glass

Never stack more than one glass layer in the same spot. A sheet over the thread is glass; the controls inside it sit directly on the sheet (use `--fill`, not another blurred layer). Nested blurs get muddy and cost performance.

## Icon set

Use the bundled pack in `assets/icons/` (52 icons, listed in `icons/INDEX.md`; inline `sprite.svg` once and reference with `<use href="#i-name"/>`). Style: 24×24 viewBox, `stroke="currentColor"`, `stroke-width="1.6"`, round caps and joins, no fill (except `stop` and `ellipsis`). Match this style when you need an icon that isn’t in the pack. Color icons with `--accent` on glass controls and `--label-2` in rows.
