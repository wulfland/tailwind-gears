// Chapter 7: which files does each instruction file apply to?
// Run from the repository root: node docs/chapter-07/check-instructions.mjs
// It reads files and runs `git ls-files`; it changes nothing and calls no service.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n').filter(Boolean)

// Glob rules as GitHub documents them for applyTo: `*` stays inside one
// directory, `**` crosses directories, and a comma separates patterns.
function toRegExp(glob) {
  const source = glob
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\/?/g, match => (match.endsWith('/') ? '\u0000' : '\u0001'))
    .replace(/\*/g, '[^/]*')
    .replace(/\?/g, '[^/]')
    .replace(/\u0000/g, '(?:.*/)?')
    .replace(/\u0001/g, '.*')
  return new RegExp(`^${source}$`)
}

function frontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  const keys = {}
  for (const line of match ? match[1].split(/\r?\n/) : []) {
    const pair = /^([A-Za-z]+):\s*(.*)$/.exec(line)
    if (pair) keys[pair[1]] = pair[2].replace(/^["']|["']$/g, '')
  }
  return keys
}

let problems = 0
const wide = '.github/copilot-instructions.md'
console.log(existsSync(wide)
  ? `${wide}: applies to every request in this repository, ${readFileSync(wide, 'utf8').length} characters`
  : `${wide}: missing`)

const folder = '.github/instructions'
const scoped = existsSync(folder)
  ? readdirSync(folder, { recursive: true }).map(String).filter(name => name.endsWith('.instructions.md')).sort()
  : []
if (scoped.length === 0) console.log(`${folder}: no path-specific instruction files`)
for (const name of scoped) {
  const applyTo = frontMatter(readFileSync(join(folder, name), 'utf8')).applyTo
  console.log(`${folder}/${name}`)
  if (!applyTo) {
    console.log('  PROBLEM: no applyTo in the front matter, so the file applies to nothing')
    problems += 1
    continue
  }
  if (/[{}]/.test(applyTo)) {
    console.log('  NOTE: braces are not in the glob syntax GitHub documents; list the patterns with commas instead')
  }
  for (const pattern of applyTo.split(',').map(part => part.trim()).filter(Boolean)) {
    const matched = files.filter(file => toRegExp(pattern).test(file))
    const examples = matched.slice(0, 3).join(', ')
    console.log(`  ${pattern}: ${matched.length} file(s)${examples ? `, for example ${examples}` : ''}`)
    if (matched.length === 0) {
      console.log('  PROBLEM: this pattern matches no file in the repository')
      problems += 1
    }
  }
}

console.log(problems === 0 ? 'No problems found.' : `${problems} problem(s) found.`)
process.exitCode = problems === 0 ? 0 : 1
