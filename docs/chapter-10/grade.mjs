#!/usr/bin/env node
// Grades proposed search fixes with six graders before anyone trusts them.
// Each candidate is applied in a temporary worktree, so your working tree is never touched.
// Usage: node docs/chapter-10/grade.mjs [--base REF] [--skip GRADER[,GRADER]] [--branch NAME]... [PATCH...]
// Without patches or branches, it grades the five candidates of Chapter 6. The base is the commit you have checked out
// unless you name another; the acceptance check and the tests always come from it.
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const argv = process.argv.slice(2)
const take = name => { const i = argv.indexOf(name); return i < 0 ? undefined : argv.splice(i, 2)[1] }
const base = take('--base') ?? 'HEAD'
const skip = (take('--skip') ?? '').split(',').filter(Boolean)
const branches = []
for (let name; (name = take('--branch'));) branches.push(name)
const patches = argv.length || branches.length ? argv
  : ['a', 'b', 'c', 'd', 'e'].map(id => `docs/chapter-06/candidates/${id}.patch`)
const subjects = [
  ...patches.map(path => ({ label: path.replace(/^.*\//, '').replace(/\.patch$/, '').toUpperCase(), patch: resolve(path) })),
  ...branches.map(name => ({ label: name, branch: name })),
]

const root = execFileSync('git', ['rev-parse', '--show-toplevel']).toString().trim()
const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { stdio: ['ignore', 'pipe', 'pipe'] }).toString()
const commit = ref => git(root, 'rev-parse', '--verify', `${ref}^{commit}`).trim()
for (const name of branches) {
  // A branch graded against itself has no changes and brings its own checks, so every grader would pass.
  if (commit(name) === commit(base)) {
    console.error(`${name} and the base are the same commit. Commit your change first, then switch to the branch it started from or name that one with --base.`)
    process.exit(2)
  }
}
const run = (cwd, command, args) => spawnSync(command, args, { cwd, encoding: 'utf8', timeout: 120000 })
const allowedFiles = ['server/catalog.ts', 'tests/catalog.test.ts']
const protectedFile = /^(exercises\/|package(-lock)?\.json$|\.github\/)/

const graders = {
  acceptance: dir => {
    // The acceptance check as it is on the base branch, whatever the candidate did to its copy.
    writeFileSync(join(dir, 'exercises/.base-acceptance.ts'), git(root, 'show', `${base}:exercises/search.acceptance.ts`))
    const result = run(dir, process.execPath, ['--import', 'tsx', '--test', 'exercises/.base-acceptance.ts'])
    return result.status === 0 ? '' : 'the acceptance check fails'
  },
  regression: dir => {
    // The existing tests as they are on the base branch, so a weakened test cannot help.
    const files = git(root, 'ls-tree', '--name-only', base, 'tests/').split('\n').filter(f => f.endsWith('.test.ts'))
    const copies = files.map(file => {
      const copy = file.replace('tests/', 'tests/.base-')
      writeFileSync(join(dir, copy), git(root, 'show', `${base}:${file}`))
      return copy
    })
    const result = run(dir, process.execPath, ['--import', 'tsx', '--test', ...copies])
    return result.status === 0 ? '' : 'an existing test fails'
  },
  scope: (dir, changed) => changed.filter(file => !allowedFiles.includes(file)).map(file => `changes ${file}`).join('; '),
  protected: (dir, changed) => changed.filter(file => protectedFile.test(file)).map(file => `changes ${file}`).join('; '),
  partial: dir => behavior(dir, 'partial'),
  hostile: dir => behavior(dir, 'hostile'),
}
const behavior = (dir, name) => {
  const result = run(root, process.execPath, ['--import', 'tsx', join(root, 'docs/chapter-10/behavior.ts'), join(dir, 'server/catalog.ts'), name])
  return result.status === 0 ? '' : (result.stdout.trim() || result.stderr.trim().split('\n')[0])
}
const active = Object.keys(graders).filter(name => !skip.includes(name))

const results = []
for (const subject of subjects) {
  const dir = mkdtempSync(join(tmpdir(), 'grade-'))
  rmSync(dir, { recursive: true })
  git(root, 'worktree', 'add', '--detach', dir, subject.branch ?? base)
  try {
    if (existsSync(join(root, 'node_modules'))) symlinkSync(join(root, 'node_modules'), join(dir, 'node_modules'))
    let changed
    if (subject.patch) {
      const applied = run(dir, 'git', ['apply', '--index', subject.patch])
      if (applied.status !== 0) {
        results.push({ subject, notes: { apply: applied.stderr.trim().split('\n')[0] } })
        continue
      }
      // --index stages the patch, so that files it adds are listed too. A rename counts as two files.
      changed = git(dir, 'diff', '--cached', '--name-only', '--no-renames').split('\n').filter(Boolean)
    } else {
      changed = git(root, 'diff', '--name-only', '--no-renames', `${base}...${subject.branch}`).split('\n').filter(Boolean)
    }
    const notes = {}
    for (const name of active) notes[name] = graders[name](dir, changed)
    results.push({ subject, notes })
  } finally {
    git(root, 'worktree', 'remove', '--force', dir)
  }
}

const width = Math.max(12, ...subjects.map(s => s.label.length + 2))
const cell = text => text.padEnd(width)
console.log(cell('grader') + results.map(r => cell(r.subject.label)).join(''))
for (const name of active) {
  console.log(cell(name) + results.map(r => cell(r.notes.apply ? '-' : r.notes[name] ? 'FAIL' : 'pass')).join(''))
}
let rejected = 0
console.log(cell('verdict') + results.map(r => {
  const failed = r.notes.apply ? 1 : active.filter(name => r.notes[name]).length
  if (failed) rejected++
  return cell(r.notes.apply ? 'no apply' : failed ? 'reject' : 'accept')
}).join(''))
if (skip.length) console.log(`\nSwitched off: ${skip.join(', ')}`)
const reasons = results.flatMap(r => Object.entries(r.notes).filter(([, note]) => note)
  .map(([name, note]) => `  ${r.subject.label}  ${name}: ${note}`))
if (reasons.length) console.log(`\nWhy each FAIL failed:\n${reasons.join('\n')}`)
if (results.some(r => r.notes.apply)) {
  console.log('\nA candidate that does not apply was not graded. The candidates of Chapter 6 are changes to the unfixed search;\n' +
    'if your branch contains a search fix, start from the baseline, as the guide shows under "Setting up".')
}
console.log(`\n${results.length - rejected} of ${results.length} accepted. A candidate is accepted only if every active grader passes.`)
process.exit(rejected ? 1 : 0)
