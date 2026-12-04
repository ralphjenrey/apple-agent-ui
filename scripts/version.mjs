// Runs during `npm version` (after package.json is bumped, before the commit and tag).
// 1. Renames "## Unreleased" in CHANGELOG.md to the new version.
// 2. (No plugin manifests in this package.)
// With --check it changes nothing.

import { readFileSync, writeFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const manifests = []
const check = process.argv.includes('--check')
let failed = false

for (const file of manifests) {
  const text = readFileSync(file, 'utf8')
  const current = JSON.parse(text).version
  if (current === version) continue
  if (check) {
    console.error(`${file} is at ${current}, package.json is at ${version}. Run: node scripts/version.mjs`)
    failed = true
    continue
  }
  writeFileSync(file, text.replace(/("version"\s*:\s*")[^"]*(")/, `$1${version}$2`))
  console.log(`${file} → ${version}`)
}

if (!check) {
  const log = readFileSync('CHANGELOG.md', 'utf8')
  if (/^## Unreleased[ \t]*$/m.test(log)) {
    writeFileSync('CHANGELOG.md', log.replace(/^## Unreleased[ \t]*$/m, `## ${version}`))
    console.log(`CHANGELOG.md: Unreleased → ${version}`)
  } else if (!new RegExp(`^## ${version.replace(/\./g, '\\.')}\\s*$`, 'm').test(log)) {
    console.error(`CHANGELOG.md has no "## Unreleased" or "## ${version}" section. Add release notes first.`)
    failed = true
  }
}

process.exit(failed ? 1 : 0)
