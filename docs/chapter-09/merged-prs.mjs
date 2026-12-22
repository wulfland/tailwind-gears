#!/usr/bin/env node
// Lists the pull requests merged into a repository's default branch in a date range.
// Read-only: it sends GET requests to GitHub's public REST API and changes nothing.
// Usage: node docs/chapter-09/merged-prs.mjs --repo OWNER/REPO --since 2026-11-01 [--until 2026-12-15] [--out FILE]
// Without a token, GitHub allows 60 requests an hour; set GITHUB_TOKEN to raise the limit.
import { writeFileSync } from 'node:fs'

const args = Object.fromEntries(process.argv.slice(2).join(' ').split('--').filter(Boolean)
  .map(part => part.trim().split(/\s+/)).map(([key, value]) => [key, value]))
const repo = args.repo ?? 'wulfland/tailwind-gears'
const since = new Date(args.since ?? '2026-11-01')
const until = new Date(args.until ? `${args.until}T23:59:59Z` : Date.now())
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'tailwind-gears-chapter-09' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers })
  if (!response.ok) throw new Error(`GET ${path} answered ${response.status}: ${await response.text()}`)
  return response.json()
}

const { default_branch: branch } = await get(`/repos/${repo}`)
const merged = []
for (let page = 1; page <= 5; page++) {
  const pulls = await get(`/repos/${repo}/pulls?state=closed&base=${branch}&sort=updated&direction=desc&per_page=100&page=${page}`)
  for (const pull of pulls) {
    const mergedAt = pull.merged_at && new Date(pull.merged_at)
    if (mergedAt && mergedAt >= since && mergedAt <= until) {
      merged.push({ number: pull.number, title: pull.title, author: pull.user.login, mergedAt: pull.merged_at,
        labels: pull.labels.map(label => label.name), url: pull.html_url, description: pull.body ?? '' })
    }
  }
  if (pulls.length < 100) break
}
merged.sort((left, right) => left.mergedAt.localeCompare(right.mergedAt))

const result = { repo, branch, since: since.toISOString(), until: until.toISOString(), pulls: merged }
const json = `${JSON.stringify(result, null, 2)}\n`
if (args.out) writeFileSync(args.out, json)
else process.stdout.write(json)
console.error(`${merged.length} pull requests merged into ${branch} of ${repo} between ${result.since.slice(0, 10)} and ${result.until.slice(0, 10)}.`)
for (const pull of merged) console.error(`#${pull.number}  ${pull.mergedAt.slice(0, 10)}  ${pull.title}`)
