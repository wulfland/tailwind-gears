#!/usr/bin/env node
// Reviews a proposed change for the Chapter 8 delegation exercise before a person reads the diff.
// Usage, from the root of your clone with the proposed change checked out:
//   node docs/chapter-08/review-change.mjs [BASE]
// BASE defaults to main. The script reads Git and runs the tests; it changes no file.
import { execSync } from 'node:child_process'

const base = process.argv[2] ?? 'main'
const git = args => execSync(`git ${args}`, { encoding: 'utf8' }).trim()
const run = command => {
  try {
    execSync(command, { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}

// Committed and uncommitted changes against the base, so the script works before and after a commit.
// `git diff` does not list files that Git does not track yet, so they are added. A rename counts as two files.
const lines = text => text.split('\n').filter(Boolean)
const changed = [...new Set([
  ...lines(git(`diff --name-only --no-renames ${base}`)),
  ...lines(git('ls-files --others --exclude-standard --full-name :/')),
])].sort()
const expected = path => /^(server|shared|tests)\//.test(path)
const protectedPath = path => path.startsWith('exercises/') || /^package(-lock)?\.json$/.test(path)

// Lines removed from existing tests. A line that only lost or gained the final newline is not counted.
const testDiff = git(`diff ${base} -- tests`).split('\n')
const added = new Set(testDiff.filter(line => line.startsWith('+') && !line.startsWith('+++')).map(line => line.slice(1)))
const removed = testDiff.filter(line => line.startsWith('-') && !line.startsWith('---') && !added.has(line.slice(1)))

const checks = [
  ['Files outside server/, shared/, and tests/', changed.filter(path => !expected(path)).join(', ') || 'none', changed.every(expected)],
  ['Protected files (exercises/, package files)', changed.filter(protectedPath).join(', ') || 'none', !changed.some(protectedPath)],
  ['Lines removed or changed in existing tests', removed.length ? removed.map(line => line.slice(1).trim()).join(' | ') : 'none', removed.length === 0],
  ['npm run check', '', run('npm run check')],
  ['Acceptance check (max-price.acceptance.ts)', '', run('node --import tsx --test docs/chapter-08/max-price.acceptance.ts')],
]

console.log(`Changed files against ${base}: ${changed.join(', ') || 'none'}\n`)
for (const [name, detail, ok] of checks) {
  console.log(`${(ok ? 'pass' : 'FAIL').padEnd(6)}${name}${detail ? `: ${detail}` : ''}`)
}
console.log('\nNot checked by this script: whether the description and the session log match the diff,')
console.log('whether the new tests test the behavior the issue asks for, and anything a person must decide.')
process.exit(checks.every(([, , ok]) => ok) ? 0 : 1)
