---
name: apple-agent-ui
description: Design and build AI agent interfaces (chat, copilots, assistants, tool-call timelines, approval prompts, task/plan progress, agent dashboards, command palettes) in Apple’s current iOS / macOS style, Liquid Glass, with a clean minimal base. Use this skill whenever the user wants an agent UI, chat UI, assistant app, "Claude-like" or "ChatGPT-like" interface, agent workspace, or tool-use visualization, and especially when they mention Apple, iOS, iOS 26, macOS, Tahoe, iPhone, Human Interface Guidelines, SF Pro, Liquid Glass, glass, glassmorphism, frosted, translucent, "clean", "minimal" or "simple" design. Also use it to restyle an existing agent or chat UI in Apple’s visual language, even if the user never says the word "skill" or "Apple".
---

# Apple-style Agent UI (Liquid Glass)

Build agent interfaces that feel like they shipped with the OS. Current iOS and macOS are built on **Liquid Glass**: a translucent, light-bending material for controls and chrome that floats above the content. Everything else stays quiet and simple. The recipe is: restrained content layer + a small number of glass elements + soft motion.

Agent UIs have a specific problem general chat UIs don’t: the agent *does things* (thinks, calls tools, waits for approval, finishes steps). Glass plus restraint keeps that activity legible without shouting. Show the result first, keep the process available but folded away.

## Workflow

1. **Pick the platform feel.** Ask only if unclear; otherwise infer.
   - *iOS*: single column, floating glass composer and toolbar buttons, large titles, inset sheets for approvals, 44pt touch targets.
   - *macOS*: floating glass sidebar + content, glass toolbar controls, denser type (13–14px), hover states, keyboard shortcuts.
   - *Responsive/both*: macOS layout above ~760px, iOS layout below.
2. **Start from `assets/template.html`.** It is a working, self-contained glass agent UI (ambient background, floating toolbar, glass sidebar, thinking row, tool calls, plan, approval sheet, composer, dark mode). Copy it and adapt rather than writing from scratch; it already encodes the tokens and publishing constraints.
3. **Use the tokens in `references/tokens.css`** for color, type, radius, glass, and motion. Don’t invent new colors.
4. **Pull component patterns from `references/components.md`** for anything the template lacks (command palette, segmented control, toggle, banner, tab bar, empty state).
5. **Use the bundled iOS assets** (below) instead of drawing icons, wallpapers, status bars or device frames from scratch.
6. **Add motion from `assets/animations/`** (spring presets, entrances, thinking/typing/glow states, drag-to-dismiss sheets). Read `references/animations.md` for the event → animation map.
7. **Check against the rules below**, then deliver (publish as an HTML page for interactive UIs, or hand over source if the user wants files).

## The Liquid Glass model: two layers

**Content layer** (messages, answers, plain text): sits directly on the background. No cards, no bubbles for the assistant, no borders. The user’s message is the one tinted accent bubble.

**Functional layer** (toolbar buttons, title pill, sidebar, composer, process/plan cards, chips, sheets, tab bar, popovers): this is where glass lives. It floats above the content, inset from the screen edges, with fully rounded shapes.

Glass is made of four ingredients, always together (see `.glass` in tokens.css):
1. a translucent tint (`--glass`, or `--glass-strong` for sheets and sidebars where legibility matters more),
2. backdrop blur + saturation boost (`blur(26px) saturate(180%)`; `40px` for sheets),
3. a **specular edge**: a 1px inner highlight along the top plus a faint hairline rim (inset box-shadows),
4. a soft, large, low-opacity shadow so it floats.

Glass only reads if there is something behind it to refract. Give the page an **ambient layer** (the soft blue/violet/teal blobs in `.ambient`) and let content scroll beneath the floating controls. A glass panel over a flat white page just looks like a gray box.

## Design rules

**Hierarchy comes from type and space, not decoration.**
- One typeface: the system stack (`-apple-system, … "SF Pro", Inter`). Rank things with weight (400 / 500 / 600) and the label ramp (primary → secondary → tertiary). Max two sizes in any one component.
- Avoid borders; use spacing, tint, or a 0.5px `--separator` hairline inside a glass card.

**Color is a single accent plus semantic system colors.**
- Accent is system blue. Use it for the primary action, links, the user’s bubble, focus, and icon buttons on glass. Nothing else is blue.
- Green/orange/red are status only. No decorative gradients on content or buttons; the only gradients are the ambient wallpaper and the scroll-edge fade.

**Shape is round and concentric.**
- Capsules (999px) for buttons, chips, the title pill, and the composer when single-line. Circles for icon buttons. Big radii for panels: 22px cards, 24–28px sidebar and composer, 34px mobile sheets. Inner radius = outer radius − padding.
- Floating means **inset**: 8–14px from the screen edge, never flush. No full-width bars.
- Icons: simple line icons, 1.5–1.75px stroke (SF Symbols feel), inline SVG. Never emoji as UI icons.

**Legibility beats beauty.**
- Text on glass uses `--label` / `--label-2`, never lighter. Prefer `--glass-strong` for anything with more than a line or two of text (sheets, sidebar, popovers).
- Don’t stack glass on glass. Controls inside a sheet sit on the sheet using `--fill`, not another blur.
- Ship all three fallbacks (they’re in the template): `@supports not (backdrop-filter)`, `prefers-reduced-transparency`, and `data-material="flat"` (an opaque, simple variant the user can ask for). Each swaps glass for `--surface`.
- Keep blur radius moderate and glass elements few; large blurred areas are expensive on phones.

**Agent-specific patterns.**
- **Answer first, process second.** The assistant’s final text is the hero. Reasoning and tool calls live in one glass card with a collapsed disclosure ("Thought for 6s", "Used 3 tools") that expands on tap.
- **Tool calls are quiet rows, not cards.** Icon + short verb phrase + status on the right (spinner → checkmark), separated by hairlines inside the process card. Detail (arguments, output) expands inline in monospace on a `--fill` inset.
- **Plans are checklists.** Rings that fill green with a check; the active step has an accent ring. Never a heavy progress bar.
- **Approvals are floating glass sheets.** Anything destructive or irreversible interrupts: plain-language title, one line of consequence, a filled capsule for the action and a tinted capsule for "Not now". Inset from the edges on iOS; centered dialog on macOS. Destructive confirms use red.
- **Streaming is calm.** A blinking caret or soft pulsing dot, not bouncing dots. Respect `prefers-reduced-motion`.
- **Errors are inline and human.** A small orange/red line with an icon and a "Try again" text button. No modals for recoverable errors.
- **Empty state = invitation.** Large title, one sentence, 3–4 glass chips. No illustrations.

**Motion feels physical.**
- Use the spring presets from `animations.css` (`--spring-smooth`, `--spring-snappy`, `--spring-bouncy`, `--spring-quick`, each with a matching `-dur`) for anything that moves: sheets, sidebar, chips, buttons, check rings. Plain ease curves (`cubic-bezier(0.25, 0.1, 0.25, 1)`, 150ms) are only for color and opacity.
- Anything draggable follows the finger, then springs on release with the finger’s velocity (`IOSMotion.draggableSheet`). Never block input during an animation.
- Glass elements respond to touch: press scales to ~0.96 (`.press`); hover (macOS) lifts 1px. Animate opacity and transform only, never blur radius.
- While the agent works, keep the motion calm: `.shimmer` on the status label, `.ai-glow.on` around the composer, 12-tick `.spinner` on running tool rows. Stop them the moment work ends.

**Copy.** Sentence case. Short verbs ("Searching the web", "Reading calendar"), not "Executing web search tool call". Use ’ and “ ” in all visible text.

## Don’t

- Don’t put glass on the content layer (assistant messages, long text) or on every surface at once. If everything is glass, nothing is.
- Don’t use glass without an ambient background behind it, or with full-bleed edge-to-edge bars.
- Don’t add colored borders, neon glows, purple "AI" gradients, or more than one accent color.
- Don’t show raw JSON, tool function names, or token counts by default; offer them behind a disclosure.
- Don’t make touch targets under 44px on iOS layouts or 28px on macOS.
- Don’t use `alert()`, `confirm()`, or `prompt()`; build sheets and dialogs in the page.
- Don’t hardcode colors in components; use the variables so dark mode and the flat fallback work.

## Dark mode and accessibility

Define every color as a variable on `:root`, redefine under `@media (prefers-color-scheme: dark)` guarded as `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]` (the template does this). Dark glass is a darker, lower-opacity tint with a dimmer specular edge over a near-black base (`#000`), and the ambient blobs drop in intensity. Keep body text at WCAG AA contrast over the *worst* part of the ambient background, give interactive elements a visible `:focus-visible` ring, label icon-only buttons with `aria-label`, and use `aria-live="polite"` on the streaming region.

## Technical constraints when publishing as a page

- One self-contained `.html` file; inline CSS and JS. No remote images. Fonts: rely on the system stack (Inter via Google Fonts is an allowed fallback for non-Apple devices).
- Include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` and respect `env(safe-area-inset-*)` (the template pads `:root` and offsets fixed elements).
- Always write both `backdrop-filter` and `-webkit-backdrop-filter`.
- Use real state in JS (plain objects or a small render function). Don’t rely on `localStorage` for anything essential; wrap it in try/catch if used.
- If the agent needs to answer for real, that is a runtime capability of the host, not a `fetch` to an API; mock responses in the UI unless told otherwise.

## iOS assets (in `assets/`)

Open `assets/preview.html` to see everything together. All assets are original work, drawn to match Apple’s look. They are not Apple’s SF Symbols or system artwork (those are licensed for Apple platforms only); if the user needs real SF Symbols, tell them to export from Apple’s SF Symbols app and use them only in apps for Apple platforms.

- **Icons** (`assets/icons/`): 52 line icons on a 24px grid, 1.6 stroke, round caps, `currentColor`, in SF Symbols style (send, plus, sparkle, bolt, wrench, terminal, globe, calendar, paperclip, mic, share, compose, sidebar, thumbs, status icons, sun/moon, and more; see `icons/INDEX.md`). For a single-file page, paste the contents of `icons/sprite.svg` once right after `<body>` and use `<svg class="i"><use href="#i-send"/></svg>`, with `svg.i{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}`. Only paste the `<symbol>` entries you use if you want a lean file. Don’t reference the external file with `<use href="icons/sprite.svg#…">`; it won’t load in a published page.
- **iOS chrome** (`assets/ios/`): `ios-chrome.css` plus `ios-chrome.html` give an iPhone frame (393×852), Dynamic Island, status bar (9:41, signal, Wi-Fi, battery), home indicator, safe-area helpers, and a macOS window with traffic lights. Use them when the user wants a device mockup or a phone-shaped preview. Skip the frame when building a real responsive app; the actual device supplies its own chrome.
- **Wallpapers** (`assets/wallpapers/`): four glass-friendly ambient palettes (aurora, dusk, mint, mono) in light and dark, as 1170×2532 SVGs. `wallpapers.css` holds them as CSS variables (`--wall-aurora-light`, …) for self-contained pages: copy only the variables you need and set `background: var(--wall-aurora-light) center/cover` (and the `-dark` one under the dark media query). They replace the `.ambient` blobs when the user wants a richer backdrop.
- **App icon** (`assets/app-icon/`): a sparkle glyph on a glass-sheen background as full-bleed 1024 squares (`app-icon-light|dark|tinted.svg` and `-1024.png`). Do not pre-round the corners; iOS masks them. On the web, show it with `border-radius: 22.37%; overflow: hidden`. Recolor the gradient stops in the SVG to match the user’s brand or accent.

## Animations (in `assets/animations/`)

- `animations.css`: spring presets as CSS variables (SwiftUI-style smooth / snappy / bouncy / quick, using `linear()` with cubic-bezier fallbacks) plus ready classes: `.press`, `.msg-in`, `.pop-in`, `.slide-up`, `.stagger`, `.sheet-motion`, `.morph`, `.tabs-motion`, `.shimmer`, `.typing`, `.spinner`, `.draw-check`, `.shake`, `.bump`, `.skeleton`, `.ai-glow`, and reduced-motion fallbacks.
- `animations.js`: `window.IOSMotion` with `spring`, `rubberBand`, `draggableSheet`, `flip`, `streamWords`, `stagger`, `replay`.
- `demo.html`: every animation, interactive. Open it when you need to see the intended feel.
- For single-file pages, paste the CSS (after `tokens.css`) into `<style>` and the JS into a `<script>`; include only the classes and helpers you use to keep the page lean.

## Reference files

- `references/tokens.css`: complete token set including the glass recipe, ambient layer, and fallbacks (light + dark). Read before styling anything new.
- `references/components.md`: snippets for components beyond the template. Read when you need one.
- `assets/template.html`: working glass starter agent UI. Copy and adapt.
- `references/animations.md`: motion principles, timing scale, agent event → animation map, recipes, accessibility. Read when adding or tuning animation.
- `assets/preview.html`: gallery of all icons, wallpapers, app icons, and a device mockup built from them.
