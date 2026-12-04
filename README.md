# apple-agent-ui

An agent skill that teaches Claude and OpenAI Codex to build AI agent interfaces in Apple’s current iOS and macOS style: Liquid Glass controls over a clean, minimal base.

It covers chat UIs, copilots, tool-call timelines, thinking rows, plan checklists, approval sheets, command palettes and agent dashboards. It comes with a working HTML template, design tokens, spring animations, icons, wallpapers and accessibility fallbacks.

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

## License

MIT © Ralph Jenrey Loquellano. Apple, iOS, macOS and Liquid Glass are trademarks of Apple Inc. This project isn’t affiliated with or endorsed by Apple.
