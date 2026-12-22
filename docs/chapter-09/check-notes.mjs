#!/usr/bin/env node
// Checks release notes against the merged pull requests they claim to describe.
// Every bullet is a claim and must cite at least one pull request as #NUMBER.
// Usage: node docs/chapter-09/check-notes.mjs NOTES.md MERGED-PRS.json
import { readFileSync } from 'node:fs'

const [notesFile, prsFile] = process.argv.slice(2)
if (!notesFile || !prsFile) {
  console.error('Usage: node docs/chapter-09/check-notes.mjs NOTES.md MERGED-PRS.json')
  process.exit(2)
}
const { repo, branch, since, until, pulls } = JSON.parse(readFileSync(prsFile, 'utf8'))
const merged = new Map(pulls.map(pull => [pull.number, pull]))
const range = `${since.slice(0, 10)} to ${until.slice(0, 10)}`

const problems = []
const cited = new Set()
readFileSync(notesFile, 'utf8').split('\n').forEach((line, index) => {
  if (!/^\s*[-*]\s+/.test(line)) return
  const numbers = [...line.matchAll(/#(\d+)/g)].map(match => Number(match[1]))
  const claim = line.replace(/^\s*[-*]\s+/, '').slice(0, 60)
  if (numbers.length === 0) problems.push(`NO SOURCE  line ${index + 1}: "${claim}" cites no pull request`)
  for (const number of numbers) {
    cited.add(number)
    if (!merged.has(number)) {
      problems.push(`NOT MERGED line ${index + 1}: #${number} is not a pull request merged into ${branch} from ${range}`)
    }
  }
})
for (const pull of pulls) {
  if (!cited.has(pull.number)) problems.push(`MISSING    #${pull.number} "${pull.title}" was merged on ${pull.mergedAt.slice(0, 10)} and is not in the notes`)
}

const claims = cited.size
console.log(`${repo}, ${branch}, ${range}: ${pulls.length} merged pull requests, ${claims} pull request numbers cited in the notes.`)
for (const problem of problems) console.log(problem)
console.log(problems.length === 0 ? 'Every claim cites a merged pull request, and every merged pull request is covered.' : `${problems.length} problem(s).`)
process.exit(problems.length === 0 ? 0 : 1)
