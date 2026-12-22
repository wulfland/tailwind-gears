#!/usr/bin/env node
// Stands in for a deployment on your machine: it applies or removes a candidate change
// and records the time in deploy.log. The development server reloads when the file changes.
// Usage: node docs/chapter-09/deploy.mjs release   or   node docs/chapter-09/deploy.mjs rollback
import { appendFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'

const patch = 'docs/chapter-06/candidates/a.patch'
const action = process.argv[2]
if (!['release', 'rollback'].includes(action)) {
  console.error('Usage: node docs/chapter-09/deploy.mjs release|rollback')
  process.exit(2)
}
const git = (...args) => execFileSync('git', args, { stdio: ['ignore', 'pipe', 'inherit'] }).toString()
if (action === 'release' && git('status', '--porcelain', '--', 'server', 'tests').trim()) {
  console.error('server/ or tests/ has uncommitted changes. Start the release from a clean working tree.')
  process.exit(1)
}
const args = [...(action === 'rollback' ? ['-R'] : []), patch]
if (spawnSync('git', ['apply', '--check', ...args]).status !== 0) {
  console.error(action === 'rollback'
    ? 'Candidate A is not applied, so there is nothing to roll back.'
    : 'Candidate A does not apply. It is a change to the unfixed search, and this branch already contains a search fix\n' +
      'or the candidate itself. Start from the baseline, as the guide shows under "Setting up the incident".')
  process.exit(1)
}
git('apply', ...args)
const line = `${new Date().toISOString()}  ${action === 'release' ? 'RELEASE ' : 'ROLLBACK'}  candidate A (${patch})`
appendFileSync('deploy.log', `${line}\n`)
console.log(line)
