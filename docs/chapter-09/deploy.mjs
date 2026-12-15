#!/usr/bin/env node
// Stands in for a deployment on your machine: it applies or removes a candidate change
// and records the time in deploy.log. The development server reloads when the file changes.
// Usage: node docs/chapter-09/deploy.mjs release   or   node docs/chapter-09/deploy.mjs rollback
import { appendFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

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
git('apply', ...(action === 'rollback' ? ['-R'] : []), patch)
const line = `${new Date().toISOString()}  ${action === 'release' ? 'RELEASE ' : 'ROLLBACK'}  candidate A (${patch})`
appendFileSync('deploy.log', `${line}\n`)
console.log(line)
