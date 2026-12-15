#!/usr/bin/env node
// Checks that every command and path an agents file names exists in this repository.
// Usage: node docs/chapter-08/check-agents.mjs [AGENTS.md]
// Run it from the root of your clone. It reads files and changes nothing.
import { existsSync, readFileSync } from 'node:fs'

const file = process.argv[2] ?? 'AGENTS.md'
if (!existsSync(file)) {
  console.error(`No ${file} in ${process.cwd()}. Run the script from the root of your clone.`)
  process.exit(1)
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const scripts = pkg.scripts ?? {}
const packages = { ...pkg.dependencies, ...pkg.devDependencies }

// Inline code spans outside fenced blocks are the commands and paths the file promises.
const text = readFileSync(file, 'utf8').replace(/^```[\s\S]*?^```/gm, '')
const spans = [...new Set([...text.matchAll(/`([^`\n]+)`/g)].map(match => match[1].trim()))]

const results = []
for (const span of spans) {
  const words = span.split(/\s+/)
  if (words[0] === 'npm') {
    const name = words[1] === 'run' ? words[2] : words[1]
    if (name === 'ci' || name === 'install') {
      results.push(['command', span, existsSync('package-lock.json'), 'package-lock.json'])
    } else {
      results.push(['command', span, name in scripts, `script "${name}" in package.json`])
    }
  } else if (words[0] === 'npx') {
    // A tool counts as present when a dependency has its name or installed its command.
    const tool = words[1]
    const found = Object.keys(packages).some(name => name === tool || name.endsWith(`/${tool}`)) ||
      existsSync(`node_modules/.bin/${tool}`)
    results.push(['command', span, found, `"${tool}" from a dependency (run npm ci first)`])
  } else if (words.length === 1 && span.includes('*')) {
    results.push(['pattern', span, null, 'not checked'])
  } else if (words.length === 1 && (span.includes('/') || /\.[a-z]+$/i.test(span))) {
    results.push(['path', span, existsSync(span), 'a file or folder at this path'])
  }
}

let problems = 0
console.log(`${"status".padEnd(8)}${"kind".padEnd(9)}${"in the file".padEnd(42)}must match`)
for (const [kind, span, ok, expectation] of results) {
  const status = ok === null ? 'skip' : ok ? 'ok' : 'MISSING'
  if (ok === false) problems++
  console.log(`${status.padEnd(8)}${kind.padEnd(9)}${span.padEnd(42)}${expectation}`)
}
console.log(`\n${results.length} commands and paths found in ${file}, ${problems} missing.`)
process.exit(problems > 0 ? 1 : 0)
