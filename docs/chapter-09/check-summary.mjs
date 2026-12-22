#!/usr/bin/env node
// Checks the times and the duration in an incident summary against the probe and deploy logs.
// Usage: node docs/chapter-09/check-summary.mjs SUMMARY.md probe.log deploy.log
// Times in the summary are read as UTC, written as 10:12, 10:12:04, or 10:12:04.123, as the logs record them.
import { readFileSync } from 'node:fs'

const [summaryFile, probeFile, deployFile] = process.argv.slice(2)
if (!deployFile) {
  console.error('Usage: node docs/chapter-09/check-summary.mjs SUMMARY.md probe.log deploy.log')
  process.exit(2)
}
const entries = file => readFileSync(file, 'utf8').split('\n').filter(Boolean)
  .map(line => ({ time: new Date(line.slice(0, 24)), state: line.slice(24).trim().split(/\s+/)[0] }))
const probe = entries(probeFile)
const deploy = entries(deployFile)

const events = []
const add = (name, entry, required) => entry && events.push({ name, time: entry.time, required })
const release = deploy.findLast(entry => entry.state === 'RELEASE')
add('the release', release, true)
const after = probe.filter(entry => entry.time >= release.time)
const firstFail = after.find(entry => entry.state === 'FAIL')
add('the first failing probe', firstFail, true)
const rollback = deploy.find(entry => entry.state === 'ROLLBACK' && entry.time >= release.time)
add('the rollback', rollback, true)
const lastFail = after.findLast(entry => entry.state === 'FAIL')
add('the last failing probe', lastFail, false)
const recovery = lastFail && after.find(entry => entry.time > lastFail.time && entry.state === 'OK')
add('the first passing probe after the rollback', recovery, true)
after.filter((entry, i) => entry.state === 'DOWN' && after[i - 1]?.state !== 'DOWN')
  .forEach(entry => add('a probe that found the server down (a restart)', entry, false))

const hhmmss = date => date.toISOString().slice(11, 19)
const secondsOfDay = date => date.getUTCHours() * 3600 + date.getUTCMinutes() * 60 + date.getUTCSeconds()
const logged = new Set([...probe, ...deploy].map(entry => entry.time.toISOString().slice(11, 23)))
// On a line with one time, the first keyword says which event the time claims to be.
// A line with several times, such as "from the first failure (10:12:04) to the recovery (10:13:04)",
// describes several events, so each time may fit any event the line names.
const keywords = [
  [/roll(ed|ing)?[ -]?back/i, 'the rollback'],
  [/releas|deploy|shipp/i, 'the release'],
  [/pass|recover|restor|resolv|normal|again/i, 'the first passing probe after the rollback'],
  [/fail|error|500|alert|detect|broke/i, 'the first failing probe'],
]
const summary = readFileSync(summaryFile, 'utf8')
const problems = []
const matched = new Set()
for (const line of summary.split('\n')) {
  const times = [...line.matchAll(/\b([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d)(?:\.(\d{3}))?)?(?!\d)/g)]
  const several = new Set(times.map(match => match[0])).size > 1
  for (const [text, h, m, s, ms] of times) {
    const seconds = Number(h) * 3600 + Number(m) * 60 + Number(s ?? 0)
    const fits = event => s === undefined
      ? Math.floor(secondsOfDay(event.time) / 60) === Math.floor(seconds / 60)
      : Math.abs(secondsOfDay(event.time) - seconds) <= 5
    const rest = line.replace(text, '')
    const claimed = keywords.map(([pattern, name]) => ({ name, at: rest.search(pattern) }))
      .filter(item => item.at >= 0).sort((left, right) => left.at - right.at).map(item => item.name)
    const named = events.filter(candidate => claimed.includes(candidate.name) ||
      (candidate.name === 'the last failing probe' && claimed.includes('the first failing probe')))
    const event = claimed.length === 0 ? events.find(fits)
      : (several && named.find(fits)) || events.find(candidate => candidate.name === claimed[0])
    if (event && fits(event)) {
      matched.add(event)
      console.log(`ok           ${text.padEnd(8)}  ${event.name} (${hhmmss(event.time)})`)
    } else if (ms && logged.has(text)) {
      // Copied from a log line that is none of the events. If it stands for one, that event is reported as missing.
      console.log(`in the logs  ${text.padEnd(8)}  another line of the logs; read the sentence yourself`)
    } else if (event) {
      matched.add(event)
      problems.push(`WRONG TIME   ${text.padEnd(8)}  the line describes ${event.name}, which the logs show at ${hhmmss(event.time)}`)
    } else {
      problems.push(`UNSUPPORTED  ${text.padEnd(8)}  matches no event in the logs`)
    }
  }
}
for (const event of events.filter(event => event.required && !matched.has(event))) {
  problems.push(`MISSING      ${hhmmss(event.time)}  ${event.name} has no time in the summary`)
}

if (firstFail && recovery) {
  const impact = Math.round((recovery.time - firstFail.time) / 1000)
  const stated = [...summary.matchAll(/(\d+)\s*(seconds?|minutes?|min|s)\b/g)]
    .map(([text, n, unit]) => ({ text, seconds: Number(n) * (unit.startsWith('m') ? 60 : 1) }))
  const close = stated.find(item => Math.abs(item.seconds - impact) <= Math.max(10, impact * 0.1))
  const measured = `${Math.floor(impact / 60)} min ${impact % 60} s, from ${hhmmss(firstFail.time)} to ${hhmmss(recovery.time)}`
  if (close) console.log(`ok           "${close.text}" matches the failing probes: ${measured}`)
  else if (stated.length) problems.push(`DURATION     "${stated.map(item => item.text).join('", "')}" does not match the failing probes: ${measured}`)
  else problems.push(`DURATION     the summary states no duration; the probes failed for ${measured}`)
}

for (const problem of problems) console.log(problem)
console.log(problems.length === 0 ? 'Every time and the duration match the logs.' : `${problems.length} problem(s).`)
process.exit(problems.length === 0 ? 0 : 1)
