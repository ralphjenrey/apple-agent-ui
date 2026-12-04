# apple-agent-ui

An agent skill that teaches Claude and OpenAI Codex to build AI agent interfaces in Apple’s current iOS and macOS style: Liquid Glass controls over a clean, minimal base.

It covers chat UIs, copilots, tool-call timelines, thinking rows, plan checklists, approval sheets, command palettes and agent dashboards. It comes with a working HTML template, design tokens, spring animations, icons, wallpapers and accessibility fallbacks.

![The included template: an agent plans a week, shows its thinking and tool calls, then asks for approval](https://raw.githubusercontent.com/ralphjenrey/apple-agent-ui/main/docs/screenshots/template-light.png)

| Dark mode | iPhone |
| --- | --- |
| ![Template in dark mode](https://raw.githubusercontent.com/ralphjenrey/apple-agent-ui/main/docs/screenshots/template-dark.png) | <img src="https://raw.githubusercontent.com/ralphjenrey/apple-agent-ui/main/docs/screenshots/template-mobile.png" alt="Template on an iPhone-size screen with a bottom approval sheet" width="280"> |

**Spring motion kit:** press, message-in, thinking shimmer, spinner-to-check, streaming text, agent glow and more.

![Animation demo page](https://raw.githubusercontent.com/ralphjenrey/apple-agent-ui/main/docs/screenshots/animations-light.png)

**Icons, wallpapers and app icon:**

![52 icons, 8 wallpapers and the app icon in light, dark and tinted](https://raw.githubusercontent.com/ralphjenrey/apple-agent-ui/main/docs/screenshots/preview-dark.png)

**Built with it:** [rjportfoliov5.vercel.app](https://rjportfoliov5.vercel.app), a portfolio with a Gemini-powered agent UI.

## Install

Claude Code and OpenAI Codex:

```bash
npx apple-agent-ui install
```

This puts the skill in `~/.claude/skills/apple-agent-ui` and `~/.agents/skills/apple-agent-ui`. Restart either tool if it’s already running.

| Option | What it does |
| --- | --- |
| `--claude` | Install for Claude Code only |
| `--codex` | Install for OpenAI Codex only |
| `--project` | Install into the current project (`./.claude/skills`, `./.agents/skills`) so your team gets it from the repo |
| `--force` | Replace an existing install, for example after updating |

Remove it with `npx apple-agent-ui uninstall`, using the same options.

### Claude.ai (web and desktop)

Download `apple-agent-ui.skill` from the [latest release](https://github.com/ralphjenrey/apple-agent-ui/releases/latest) and upload it in **Settings → Capabilities → Skills**.

## Use it

You don’t need to name the skill. Ask for an agent or chat interface, for example:

- “Build a chat UI for my support agent in Apple’s style”
- “Make a macOS-style dashboard showing my agent’s tool calls and plan”
- “Restyle this chat page with Liquid Glass”

## What’s inside

```
skill/apple-agent-ui/
├── SKILL.md                 Workflow and design rules
├── references/
│   ├── tokens.css           Colors, type, radius, glass recipe and fallbacks (light and dark)
│   ├── components.md        Component patterns
│   └── animations.md        Motion guide
└── assets/
    ├── template.html        Working glass agent UI to start from
    ├── animations/          Spring easings and agent motion (CSS + JS)
    ├── ios/                 iOS status bar and chrome
    ├── icons/               SF Symbols-style SVG icons
    ├── wallpapers/          Ambient backgrounds
    └── app-icon/            App icon in light, dark and tinted
```

## Versions and releases

Versions follow [Semantic Versioning](https://semver.org/). Every version has a [GitHub release](https://github.com/ralphjenrey/apple-agent-ui/releases) with notes and a `apple-agent-ui.skill` file, and [CHANGELOG.md](CHANGELOG.md) lists what changed.

To release a new version:

1. Add your notes under `## Unreleased` at the top of `CHANGELOG.md`.
2. Bump the version. This renames `Unreleased` to the new version, then commits and tags:
   ```bash
   npm version patch   # fixes: 1.0.0 → 1.0.1
   npm version minor   # new features: 1.0.0 → 1.1.0
   npm version major   # breaking changes: 1.0.0 → 2.0.0
   ```
3. Push the commit and tag:
   ```bash
   git push --follow-tags
   ```

The [Release workflow](.github/workflows/release.yml) then checks that the tag matches `package.json`, runs `npm run check`, builds `apple-agent-ui.skill` and creates the GitHub release from the changelog.

npm publishing from the workflow is off by default. To turn it on, add the workflow as a trusted publisher on npmjs.com (package Settings → Trusted publishing → GitHub Actions, workflow `release.yml`), then set the repository variable `NPM_PUBLISH` to `true`. Until then, publish by hand with `npm publish`.

## License

MIT © Ralph Jenrey Loquellano. Apple, iOS, macOS and Liquid Glass are trademarks of Apple Inc. This project isn’t affiliated with or endorsed by Apple.
