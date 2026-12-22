#!/usr/bin/env node
// A synthetic probe for the local catalog: three requests every few seconds, one line per round.
// Usage: node docs/chapter-09/probe.mjs [--url http://127.0.0.1:5173] [--interval 2] [--log probe.log]
// Stop it with Ctrl+C. Times are UTC, so they compare directly with deploy.log.
import { appendFileSync } from 'node:fs'

const option = (name, fallback) => {
  const index = process.argv.indexOf(`--${name}`)
  return index > 0 ? process.argv[index + 1] : fallback
}
const base = option('url', 'http://127.0.0.1:5173')
const interval = Number(option('interval', '2')) * 1000
const logFile = option('log', 'probe.log')
const checks = [
  ['health', '/api/health'],
  ['Helmet', '/api/products?q=Helmet'],
  ['"("', `/api/products?q=${encodeURIComponent('(')}`],
]

async function round() {
  const time = new Date().toISOString()
  const parts = []
  let failed = false
  for (const [name, path] of checks) {
    try {
      const response = await fetch(base + path, { signal: AbortSignal.timeout(1500) })
      const body = response.headers.get('content-type')?.includes('json') ? await response.json() : await response.text()
      const count = typeof body === 'object' && 'total' in body ? ` (${body.total})` : ''
      parts.push(`${name} ${response.status}${count}`)
      if (response.status !== 200) failed = true
    } catch (error) {
      parts.push(`${name} unreachable`)
      failed = true
    }
  }
  const unreachable = parts.every(part => part.endsWith('unreachable'))
  const line = `${time}  ${unreachable ? 'DOWN' : failed ? 'FAIL' : 'OK  '}  ${parts.join('  ')}`
  console.log(line)
  appendFileSync(logFile, `${line}\n`)
}

await round()
setInterval(round, interval)
