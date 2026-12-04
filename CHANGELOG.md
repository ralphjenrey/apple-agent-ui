# Changelog

All notable changes are listed here. Versions follow [Semantic Versioning](https://semver.org/).

## 1.0.1

- Add release automation: pushing a version tag creates the GitHub release with a `.skill` file and can publish to npm.
- Add `npm version` support that renames `## Unreleased` in the changelog to the new version.
- Add screenshots of the template, animations, icons and wallpapers to the README.

## 1.0.0

- First release of the apple-agent-ui skill for Claude Code, OpenAI Codex and Claude.ai.
- `npx apple-agent-ui install` with `--claude`, `--codex`, `--project` and `--force`, plus `uninstall`.
