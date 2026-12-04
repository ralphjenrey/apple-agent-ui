#!/usr/bin/env node
// Installs the apple-agent-ui skill for Claude (Claude Code) and OpenAI (Codex).
// No dependencies: it only copies the skill folder.

import { cpSync, existsSync, readFileSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const NAME = 'apple-agent-ui'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'skill', NAME)
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

// Where each agent looks for skills.
//   Claude Code: ~/.claude/skills (personal) or ./.claude/skills (project)
//   OpenAI Codex: ~/.agents/skills (personal) or ./.agents/skills (project)
const TARGETS = {
  claude: { label: 'Claude Code', user: join(homedir(), '.claude', 'skills'), project: join(process.cwd(), '.claude', 'skills') },
  codex: { label: 'OpenAI Codex', user: join(homedir(), '.agents', 'skills'), project: join(process.cwd(), '.agents', 'skills') },
}

const help = `${NAME} ${version}
Apple-style Liquid Glass agent UI skill for Claude and OpenAI Codex.

Usage
  npx ${NAME} install [options]     Install the skill
  npx ${NAME} uninstall [options]   Remove the skill
  npx ${NAME} path                  Print where the skill files are in this package

Options
  --claude      Only Claude Code
  --codex       Only OpenAI Codex
  --project     Install into the current project instead of your home folder
  --force       Replace an existing install
  -h, --help    Show this help

With neither --claude nor --codex, both are used.

Claude.ai (web and desktop): upload the zipped skill folder in Settings > Capabilities > Skills.
`

const args = process.argv.slice(2)
const cmd = args.find((a) => !a.startsWith('-'))
const flag = (f) => args.includes(f)

if (!cmd || flag('-h') || flag('--help')) {
  console.log(help)
  process.exit(cmd ? 0 : 1)
}
if (cmd === 'path') {
  console.log(source)
  process.exit(0)
}
if (cmd !== 'install' && cmd !== 'uninstall') {
  console.error(`Unknown command "${cmd}".\n\n${help}`)
  process.exit(1)
}

const picked = Object.keys(TARGETS).filter((k) => flag(`--${k}`))
const agents = picked.length ? picked : Object.keys(TARGETS)
const scope = flag('--project') ? 'project' : 'user'
let failed = false

for (const key of agents) {
  const t = TARGETS[key]
  const dest = join(t[scope], NAME)
  if (cmd === 'uninstall') {
    if (existsSync(dest)) {
      rmSync(dest, { recursive: true, force: true })
      console.log(`✓ Removed from ${t.label}: ${dest}`)
    } else {
      console.log(`- Not installed for ${t.label}: ${dest}`)
    }
    continue
  }
  if (existsSync(dest) && !flag('--force')) {
    console.error(`✗ ${t.label}: ${dest} already exists. Run again with --force to replace it.`)
    failed = true
    continue
  }
  rmSync(dest, { recursive: true, force: true })
  cpSync(source, dest, { recursive: true })
  console.log(`✓ Installed for ${t.label}: ${dest}`)
}

if (cmd === 'install' && !failed) {
  console.log('\nRestart Claude Code or Codex if it is already running. Then ask for an agent or chat UI in Apple’s style.')
}
process.exit(failed ? 1 : 0)
